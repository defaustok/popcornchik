import { Injectable } from '@nestjs/common';
import { PrismaService } from '../db/prisma.service';
import { TorrentsService } from '../torrents/torrents.service';
import { ImdbService } from '../imdb/imdb.service';
import { TMDBDataAggregatorService } from '../imdb/tmdb-data-aggregator.service';
import { spawn } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

@Injectable()
export class VideosService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly torrentsService: TorrentsService,
    private readonly imdbService: ImdbService,
    private readonly tmdbDataAggregator: TMDBDataAggregatorService,
  ) {}

  extractInfoHash(id: string | undefined): string | null {
    if (!id) return null;
    const str = String(id);
    if (str.startsWith('magnet:')) {
      const match = str.match(/xt=urn:btih:([a-fA-F0-9]{40})/);
      if (match) return match[1];
      const anyMatch = str.match(/xt=urn:btih:([^&]+)/);
      if (anyMatch) return anyMatch[1];
    }
    if (str.length === 40 && /^[a-fA-F0-9]+$/.test(str)) return str;
    return null;
  }

  /**
   * Retry wrapper for async operations with exponential backoff
   */
  private async retryWithBackoff<T>(
    operation: () => Promise<T>,
    maxRetries = 3,
    baseDelay = 1000,
    operationName = 'operation',
  ): Promise<T> {
    let lastError: Error;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error as Error;

        if (attempt === maxRetries) {
          console.error(
            `${operationName} failed after ${maxRetries + 1} attempts:`,
            error.message,
          );
          throw lastError;
        }

        const delay = baseDelay * Math.pow(2, attempt); // Exponential backoff
        console.warn(
          `${operationName} failed on attempt ${attempt + 1}, retrying in ${delay}ms:`,
          error.message,
        );

        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }

    throw lastError!;
  }

  /**
   * Fetch TMDB data with comprehensive error handling and retry logic
   */
  private async fetchTMDBDataWithRetry(imdbId: string) {
    return this.retryWithBackoff(
      async () => {
        console.log(`Fetching TMDB data for IMDB ID: ${imdbId}`);

        // First, search for the IMDB ID to get TMDB ID and media type
        const searchData = await this.imdbService.findByImdbId(imdbId);

        if (
          !searchData ||
          (!searchData.movie_results?.length && !searchData.tv_results?.length)
        ) {
          throw new Error(`No TMDB results found for IMDB ID: ${imdbId}`);
        }

        let tmdbId: number;
        let mediaType: 'movie' | 'tv';

        if (searchData.movie_results && searchData.movie_results.length > 0) {
          tmdbId = searchData.movie_results[0].id;
          mediaType = 'movie';
        } else if (searchData.tv_results && searchData.tv_results.length > 0) {
          tmdbId = searchData.tv_results[0].id;
          mediaType = 'tv';
        } else {
          throw new Error('No movie or TV results found in TMDB data');
        }

        console.log(`Found TMDB ID: ${tmdbId}, Media Type: ${mediaType}`);

        // Now fetch comprehensive data using the TMDB ID and media type
        const tmdbData = await this.tmdbDataAggregator.fetchCompleteData(
          tmdbId,
          mediaType,
        );

        if (!tmdbData || !tmdbData.details || !tmdbData.details['en-US']) {
          throw new Error(
            `No comprehensive TMDB data available for TMDB ID: ${tmdbId}`,
          );
        }

        return { tmdbData, tmdbId, mediaType };
      },
      3,
      1000,
      'TMDB data fetching',
    );
  }

  async createVideo(
    ownerId: number,
    title: string,
    overview?: string,
    isPublic = false,
    imdbId?: string,
    magnetLinks?: string[],
  ) {
    // Check if IMDB ID already exists
    if (imdbId) {
      const existingVideo = await this.prisma.video.findUnique({
        where: { imdbId },
      });
      if (existingVideo) {
        throw new Error('Video with this IMDB ID already exists');
      }
    }

    const videoData: any = {
      ownerId,
      originalTitle: title,
      isPublic,
    };

    if (imdbId) {
      videoData.imdbId = imdbId;
    }

    const video = await this.prisma.video.create({
      data: videoData,
    });

    // Fetch comprehensive TMDB data if IMDB ID is provided
    if (imdbId) {
      try {
        const { tmdbData, tmdbId, mediaType } =
          await this.fetchTMDBDataWithRetry(imdbId);

        const englishDetails = tmdbData.details['en-US'];

        // Determine if this is a movie or TV show
        const isMovie = mediaType === 'movie';

        // Cast to appropriate type for field access
        const movieDetails = isMovie ? (englishDetails as any) : null;
        const tvDetails = !isMovie ? (englishDetails as any) : null;

        // Prepare update data with proper type handling - only use fields that exist in Prisma schema
        const updateData: any = {
          tmdbId: tmdbId,
          originalTitle: isMovie
            ? movieDetails.original_title
            : tvDetails.original_name,
          releaseDate: isMovie
            ? movieDetails.release_date
            : tvDetails.first_air_date,
          posterPath: englishDetails.poster_path,
          backdropPath: englishDetails.backdrop_path,
          voteAverage: englishDetails.vote_average,
          voteCount: englishDetails.vote_count,
          popularity: englishDetails.popularity,
          status: englishDetails.status,
        };

        // Add movie-specific fields
        if (isMovie) {
          updateData.runtime = movieDetails.runtime;
          updateData.budget = movieDetails.budget;
          updateData.revenue = movieDetails.revenue;
        } else {
          // TV show specific fields
          updateData.runtime = tvDetails.episode_run_time?.[0];
        }

        // Update video with TMDB data
        await this.prisma.video.update({
          where: { id: video.id },
          data: updateData,
        });

        console.log(
          `Successfully updated video ${video.id} with comprehensive TMDB data`,
        );
      } catch (error) {
        console.error(
          `Failed to fetch comprehensive TMDB data for IMDB ID ${imdbId}:`,
          error.message,
        );
        // Log detailed error information for debugging
        if (error.stack) {
          console.error('Error stack:', error.stack);
        }
        // Continue with basic video creation even if TMDB fetching fails
      }
    }

    if (magnetLinks && magnetLinks.length) {
      // Process each magnet link with metadata extraction
      for (const magnetUri of magnetLinks) {
        await this.addTorrentLinkWithMetadata(video.id, magnetUri);
      }
    }

    return this.getVideo(video.id);
  }

  async searchMoviesAndTV(
    query: string,
    type?: 'movie' | 'tv' | 'multi',
    page: number = 1,
    includeAdult: boolean = true,
    language: string = 'en-US',
  ) {
    return this.imdbService.searchMoviesAndTV(
      query,
      type,
      page,
      includeAdult,
      language,
    );
  }

  async getVideo(id: number) {
    if (!id || isNaN(id) || id <= 0) {
      throw new Error('Invalid video ID');
    }
    return this.prisma.video.findUnique({
      where: { id },
      include: {
        // owner & collection
        owner: true,
        collection: true,
        // media & torrents
        torrents: { include: { torrent: true } },
        videos: true,
        images: { include: { image: true } },
        // textual translations
        translations: { include: { translation: true } },
        alternativeTitles: true,
        // people
        cast: { include: { person: { include: { translations: true } } } },
        crew: { include: { person: { include: { translations: true } } } },
        // taxonomies
        genres: { include: { genre: { include: { translations: true } } } },
        keywords: { include: { keyword: true } },
        companies: { include: { company: true } },
        countries: { include: { country: true } },
        languages: { include: { language: true } },
        networks: { include: { network: { include: { translations: true } } } },
        // seasons & episodes
        seasons: { include: { episodes: true } },
        episodes: true,
        // reviews & providers
        reviews: { include: { review: true } },
        watchProviders: { include: { provider: true } },
        // release dates
        releaseDates: true,
        // collection links
        collections: true,
        collectionParts: true,
      },
    });
  }

  async listPublicVideos() {
    return this.prisma.video.findMany({
      where: { isPublic: true },
      orderBy: { createdAt: 'desc' },
      include: {
        torrents: true,
        genres: {
          include: {
            genre: {
              include: {
                translations: true,
              },
            },
          },
        },
      },
    });
  }

  async listMyVideos(ownerId: number) {
    return this.prisma.video.findMany({
      where: { ownerId },
      orderBy: { createdAt: 'desc' },
      include: {
        torrents: true,
        genres: {
          include: {
            genre: {
              include: {
                translations: true,
              },
            },
          },
        },
      },
    });
  }

  async addTorrentLinkWithMetadata(
    videoId: number,
    magnetUri: string,
    label?: string,
  ) {
    const infoHash = this.extractInfoHash(magnetUri);

    if (!infoHash) {
      throw new Error('Invalid magnet link');
    }

    // Load torrent to extract metadata
    let torrentMetadata = {};
    try {
      const torrent = await this.torrentsService.loadTorrentFromId(infoHash);

      if (torrent && torrent.files && torrent.files.length > 0) {
        // Find the largest video file (likely the main content)
        const videoFiles = torrent.files
          .filter((file) =>
            /\.(mp4|mkv|avi|mov|wmv|flv|webm)$/i.test(file.name),
          )
          .sort((a, b) => b.length - a.length);

        const videoFile = videoFiles[0];

        if (videoFile) {
          console.log(
            `Found video file: ${videoFile.name} (${videoFile.length} bytes)`,
          );

          try {
            // Extract real metadata using ffmpeg
            console.log('Extracting real video metadata using ffmpeg...');
            const fileIndex = torrent.files.indexOf(videoFile);
            const realMetadata = await this.extractMetadataFromTorrent(
              torrent,
              fileIndex,
            );

            torrentMetadata = {
              name: torrent.name || videoFile.name,
              size: videoFile.length,
              format: this.extractFormat(videoFile.name),
              resolution:
                realMetadata.video.width && realMetadata.video.height
                  ? `${realMetadata.video.width}x${realMetadata.video.height}`
                  : null,
              quality: this.extractQuality(videoFile.name), // Still use filename for quality hints
              videoCodec: realMetadata.video.codec,
              audioCodec: realMetadata.audio?.codec || null,
              duration: realMetadata.duration,
              bitrate: realMetadata.bitrate,
              frameRate: realMetadata.video.frameRate,
              audioChannels: realMetadata.audio?.channels || null,
              subtitles: this.extractSubtitles(torrent.files),
              languages: this.extractLanguages(videoFile.name), // Still use filename for language hints
              // Store additional technical details
              videoBitrate: realMetadata.video.bitrate,
              audioBitrate: realMetadata.audio?.bitrate || null,
              pixelFormat: realMetadata.video.pixelFormat,
              sampleRate: realMetadata.audio?.sampleRate || null,
              // Store detailed audio and subtitle track information
              audioTracks: realMetadata.audioTracks || [],
              subtitleTracks: realMetadata.subtitleTracks || [],
            };

            console.log('Successfully extracted video metadata:', {
              duration: realMetadata.duration,
              resolution: `${realMetadata.video.width}x${realMetadata.video.height}`,
              videoCodec: realMetadata.video.codec,
              frameRate: realMetadata.video.frameRate,
            });
          } catch (ffmpegError) {
            console.warn(
              'FFmpeg metadata extraction failed, falling back to filename parsing:',
              ffmpegError.message,
            );
            // Fallback to filename-based extraction
            torrentMetadata = {
              name: torrent.name || videoFile.name,
              size: videoFile.length,
              format: this.extractFormat(videoFile.name),
              resolution: this.extractResolution(videoFile.name),
              quality: this.extractQuality(videoFile.name),
              videoCodec: this.extractVideoCodec(videoFile.name),
              audioCodec: this.extractAudioCodec(videoFile.name),
              duration: null,
              bitrate: null,
              frameRate: null,
              audioChannels: null,
              subtitles: this.extractSubtitles(torrent.files),
              languages: this.extractLanguages(videoFile.name),
            };
          }
        }
      }
    } catch (error) {
      console.warn('Failed to extract torrent metadata:', error.message);
      // Continue with basic metadata
      torrentMetadata = {
        name: label || infoHash,
        size: null,
        format: null,
        resolution: null,
        quality: null,
        videoCodec: null,
        audioCodec: null,
        duration: null,
        bitrate: null,
        frameRate: null,
        audioChannels: null,
        subtitles: [],
        languages: [],
      };
    }

    // Check if torrent already exists for this video
    // Since VideoTorrentLink doesn't have magnetUri field, we need to check via the torrent relation
    const existingTorrentLinks = await this.prisma.videoTorrentLink.findMany({
      where: {
        videoId: videoId,
      },
      include: {
        torrent: true,
      },
    });

    const existingTorrent = existingTorrentLinks.find(
      (link) => link.torrent.infoHash === infoHash,
    );

    if (existingTorrent) {
      console.log(
        `Torrent already exists for video ${videoId} with infoHash: ${infoHash}`,
      );
      return this.getVideo(videoId);
    }

    try {
      // First create the torrent if it doesn't exist
      let torrent = await this.prisma.torrent.findUnique({
        where: { infoHash },
      });

      if (!torrent) {
        torrent = await this.prisma.torrent.create({
          data: {
            infoHash,
            name: torrentMetadata['name'] || infoHash,
            size: torrentMetadata['size'] || 0,
          },
        });
      }

      // Then create the video-torrent link
      await this.prisma.videoTorrentLink.create({
        data: {
          video: {
            connect: { id: videoId },
          },
          torrent: {
            connect: { id: torrent.id },
          },
        },
      });
    } catch (error) {
      console.error('Database error creating torrent link:', error);

      // Handle specific Prisma error codes
      if (error.code === 'P2002') {
        // Unique constraint violation - this shouldn't happen due to our check above,
        // but handle it gracefully just in case
        console.log(
          `Concurrent torrent creation detected for video ${videoId}`,
        );
        return this.getVideo(videoId);
      }

      throw new Error(`Failed to create torrent link: ${error.message}`);
    }

    return this.getVideo(videoId);
  }

  // Helper methods for metadata extraction
  private extractFormat(filename: string): string | null {
    const match = filename.match(/\.([^.]+)$/);
    return match ? match[1].toLowerCase() : null;
  }

  // Extract video metadata using ffmpeg
  private async extractVideoMetadata(videoPath: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const ffprobe = spawn('ffprobe', [
        '-v',
        'quiet',
        '-print_format',
        'json',
        '-show_format',
        '-show_streams',
        videoPath,
      ]);

      let output = '';
      let errorOutput = '';

      ffprobe.stdout.on('data', (data) => {
        output += data.toString();
      });

      ffprobe.stderr.on('data', (data) => {
        errorOutput += data.toString();
      });

      ffprobe.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`ffprobe exited with code ${code}: ${errorOutput}`));
          return;
        }

        try {
          const data = JSON.parse(output);
          const videoStream = data.streams.find(
            (stream: any) => stream.codec_type === 'video',
          );
          const audioStreams = data.streams.filter(
            (stream: any) => stream.codec_type === 'audio',
          );
          const subtitleStreams = data.streams.filter(
            (stream: any) => stream.codec_type === 'subtitle',
          );

          if (!videoStream) {
            reject(new Error('No video stream found'));
            return;
          }

          const metadata = {
            duration: data.format.duration
              ? parseFloat(data.format.duration)
              : null,
            size: data.format.size ? Number(data.format.size) : null,
            bitrate: data.format.bit_rate ? Number(data.format.bit_rate) : null,
            format: data.format.format_name || null,
            video: {
              codec: videoStream.codec_name || null,
              width: videoStream.width || null,
              height: videoStream.height || null,
              frameRate: videoStream.r_frame_rate
                ? this.parseFrameRate(videoStream.r_frame_rate)
                : null,
              bitrate: videoStream.bit_rate
                ? Number(videoStream.bit_rate)
                : null,
              pixelFormat: videoStream.pix_fmt || null,
            },
            audio:
              audioStreams.length > 0
                ? {
                    codec: audioStreams[0].codec_name || null,
                    channels: audioStreams[0].channels || null,
                    sampleRate: audioStreams[0].sample_rate
                      ? Number(audioStreams[0].sample_rate)
                      : null,
                    bitrate: audioStreams[0].bit_rate
                      ? Number(audioStreams[0].bit_rate)
                      : null,
                  }
                : null,
            audioTracks: audioStreams.map((stream: any) => ({
              language: stream.tags?.language || 'und',
              title: stream.tags?.title || null,
              codec: stream.codec_name || null,
              channels: stream.channels || null,
              bitrate: stream.bit_rate ? Number(stream.bit_rate) : null,
              sampleRate: stream.sample_rate
                ? Number(stream.sample_rate)
                : null,
            })),
            subtitleTracks: subtitleStreams.map((stream: any) => ({
              language: stream.tags?.language || 'und',
              title: stream.tags?.title || null,
              format: stream.codec_name || null,
              forced: stream.disposition?.forced === 1,
            })),
          };

          resolve(metadata);
        } catch (error) {
          reject(new Error(`Failed to parse ffprobe output: ${error.message}`));
        }
      });

      ffprobe.on('error', (error) => {
        reject(new Error(`Failed to spawn ffprobe: ${error.message}`));
      });
    });
  }

  private parseFrameRate(frameRateStr: string): number | null {
    if (!frameRateStr) return null;

    // Handle cases like "24000/1001" or "30"
    if (frameRateStr.includes('/')) {
      const [numerator, denominator] = frameRateStr.split('/').map(Number);
      return denominator !== 0 ? numerator / denominator : null;
    }

    return parseFloat(frameRateStr) || null;
  }

  // Download a small chunk of video file and extract metadata
  private async extractMetadataFromTorrent(
    torrent: any,
    fileIndex: number,
  ): Promise<any> {
    const tempDir = path.join(os.tmpdir(), 'video-metadata-' + Date.now());
    const tempFile = path.join(tempDir, 'sample.mp4');

    try {
      // Create temp directory
      await fs.promises.mkdir(tempDir, { recursive: true });

      const file = torrent.files[fileIndex];
      if (!file) {
        throw new Error('File not found in torrent');
      }

      // Download first 5MB of the file (should be enough for metadata)
      const sampleSize = Math.min(5 * 1024 * 1024, file.length);

      console.log(
        `Downloading first ${sampleSize} bytes of ${file.name} for metadata extraction...`,
      );

      // Create a write stream for the temp file
      const writeStream = fs.createWriteStream(tempFile);

      // Create read stream for the first chunk
      const readStream = file.createReadStream({
        start: 0,
        end: sampleSize - 1,
      });

      await new Promise<void>((resolve, reject) => {
        readStream.pipe(writeStream);
        readStream.on('error', reject);
        writeStream.on('error', reject);
        writeStream.on('finish', resolve);
      });

      // Extract metadata using ffprobe
      console.log('Extracting metadata using ffprobe...');
      const metadata = await this.extractVideoMetadata(tempFile);

      return metadata;
    } catch (error) {
      console.error('Failed to extract metadata from torrent:', error);
      throw error;
    } finally {
      // Clean up temp files
      try {
        if (fs.existsSync(tempFile)) {
          await fs.promises.unlink(tempFile);
        }
        await fs.promises.rmdir(tempDir);
      } catch (cleanupError) {
        console.warn('Failed to clean up temp files:', cleanupError);
      }
    }
  }

  private extractResolution(filename: string): string | null {
    const patterns = [
      /(\d{3,4}p)/i,
      /(\d{3,4}x\d{3,4})/i,
      /(4K|UHD|HDR)/i,
      /(720p|1080p|1440p|2160p)/i,
    ];

    for (const pattern of patterns) {
      const match = filename.match(pattern);
      if (match) return match[1];
    }
    return null;
  }

  private extractQuality(filename: string): string | null {
    const qualities = [
      'BluRay',
      'BRRip',
      'BDRip',
      'DVDRip',
      'HDRip',
      'WEBRip',
      'WEB-DL',
      'HDTV',
      'PDTV',
      'DSRip',
      'CAM',
      'TS',
      'TC',
    ];
    const upperFilename = filename.toUpperCase();
    return (
      qualities.find((q) => upperFilename.includes(q.toUpperCase())) || null
    );
  }

  private extractVideoCodec(filename: string): string | null {
    const codecs = [
      'x264',
      'x265',
      'H264',
      'H265',
      'HEVC',
      'AV1',
      'VP9',
      'MPEG4',
      'DIVX',
      'XVID',
    ];
    const upperFilename = filename.toUpperCase();
    return codecs.find((c) => upperFilename.includes(c.toUpperCase())) || null;
  }

  private extractAudioCodec(filename: string): string | null {
    const codecs = [
      'AAC',
      'AC3',
      'DTS',
      'DTS-HD',
      'TrueHD',
      'Atmos',
      'MP3',
      'FLAC',
      'OGG',
      'OPUS',
    ];
    const upperFilename = filename.toUpperCase();
    return codecs.find((c) => upperFilename.includes(c.toUpperCase())) || null;
  }

  private extractSubtitles(files: any[]): string[] {
    const subtitleFiles = files.filter((file) =>
      /\.(srt|sub|ass|ssa|vtt)$/i.test(file.name),
    );
    return subtitleFiles.map((f) => f.name);
  }

  private extractLanguages(filename: string): string[] {
    const languages = [
      'EN',
      'ES',
      'FR',
      'DE',
      'IT',
      'PT',
      'RU',
      'JA',
      'KO',
      'ZH',
      'AR',
      'HI',
    ];
    const upperFilename = filename.toUpperCase();
    return languages.filter((l) => upperFilename.includes(l));
  }

  // Legacy method for backward compatibility
  async addTorrentLink(videoId: number, magnetUri: string, label?: string) {
    return this.addTorrentLinkWithMetadata(videoId, magnetUri, label);
  }

  async removeTorrentLink(videoId: number, linkId: number) {
    await this.prisma.videoTorrentLink.delete({ where: { id: linkId } });
    return this.getVideo(videoId);
  }

  async updateVideo(
    videoId: number,
    ownerId: number,
    data: { title?: string; overview?: string; isPublic?: boolean },
  ) {
    const video = await this.getVideo(videoId);
    if (!video) throw new Error('Video not found');
    if (video.ownerId !== ownerId) throw new Error('Forbidden');
    return this.prisma.video.update({
      where: { id: videoId },
      data: {
        originalTitle: typeof data.title === 'string' ? data.title : undefined,
        // Note: overview field doesn't exist in Video model, it should be handled via translations
        isPublic:
          typeof data.isPublic === 'boolean' ? data.isPublic : undefined,
      },
      include: { torrents: true },
    });
  }

  async deleteVideo(videoId: number, ownerId: number) {
    const video = await this.getVideo(videoId);
    if (!video) throw new Error('Video not found');
    if (video.ownerId !== ownerId) throw new Error('Forbidden');
    await this.prisma.videoTorrentLink.deleteMany({ where: { videoId } });
    await this.prisma.video.delete({ where: { id: videoId } });
    return { success: true };
  }

  async addTorrentsToExistingVideo(
    videoId: number,
    ownerId: number,
    magnetLinks: string[],
  ) {
    const video = await this.getVideo(videoId);
    if (!video) throw new Error('Video not found');
    if (video.ownerId !== ownerId) throw new Error('Forbidden');

    for (const magnetUri of magnetLinks) {
      await this.addTorrentLinkWithMetadata(videoId, magnetUri);
    }

    return this.getVideo(videoId);
  }

  // Voting functionality
  // Simple in-memory voting system since schema doesn't have voting fields
  private torrentVotes = new Map<
    number,
    { upvotes: number; downvotes: number }
  >();

  async upvoteTorrent(torrentLinkId: number) {
    // Verify the torrent link exists
    const torrentLink = await this.prisma.videoTorrentLink.findUnique({
      where: { id: torrentLinkId },
    });

    if (!torrentLink) {
      throw new Error('Torrent link not found');
    }

    // Initialize votes if not exists
    if (!this.torrentVotes.has(torrentLinkId)) {
      this.torrentVotes.set(torrentLinkId, { upvotes: 0, downvotes: 0 });
    }

    // Increment upvote
    const votes = this.torrentVotes.get(torrentLinkId)!;
    votes.upvotes++;

    console.log(
      `Upvoted torrent link ${torrentLinkId}: ${votes.upvotes} upvotes, ${votes.downvotes} downvotes`,
    );

    return {
      id: torrentLinkId,
      upvotes: votes.upvotes,
      downvotes: votes.downvotes,
      score: votes.upvotes - votes.downvotes,
    };
  }

  async downvoteTorrent(torrentLinkId: number) {
    // Verify the torrent link exists
    const torrentLink = await this.prisma.videoTorrentLink.findUnique({
      where: { id: torrentLinkId },
    });

    if (!torrentLink) {
      throw new Error('Torrent link not found');
    }

    // Initialize votes if not exists
    if (!this.torrentVotes.has(torrentLinkId)) {
      this.torrentVotes.set(torrentLinkId, { upvotes: 0, downvotes: 0 });
    }

    // Increment downvote
    const votes = this.torrentVotes.get(torrentLinkId)!;
    votes.downvotes++;

    console.log(
      `Downvoted torrent link ${torrentLinkId}: ${votes.upvotes} upvotes, ${votes.downvotes} downvotes`,
    );

    return {
      id: torrentLinkId,
      upvotes: votes.upvotes,
      downvotes: votes.downvotes,
      score: votes.upvotes - votes.downvotes,
    };
  }

  async getTorrentVotes(torrentLinkId: number) {
    // Verify the torrent link exists
    const torrentLink = await this.prisma.videoTorrentLink.findUnique({
      where: { id: torrentLinkId },
    });

    if (!torrentLink) {
      throw new Error('Torrent link not found');
    }

    // Return votes or default
    const votes = this.torrentVotes.get(torrentLinkId) || {
      upvotes: 0,
      downvotes: 0,
    };

    return {
      id: torrentLinkId,
      upvotes: votes.upvotes,
      downvotes: votes.downvotes,
      score: votes.upvotes - votes.downvotes,
    };
  }

  /**
   * Get TMDB translation for a video in the specified language
   */
  async getTMDBTranslation(tmdbId: number, language: string): Promise<any> {
    try {
      const [iso639_1, iso3166_1 = 'US'] = language.split('-');

      console.log(
        `getTMDBTranslation: tmdbId=${tmdbId}, language=${language}, iso639_1=${iso639_1}, iso3166_1=${iso3166_1}`,
      );

      // Find the video by TMDB ID
      const video = await this.prisma.video.findFirst({
        where: { tmdbId },
      });

      if (!video) {
        console.log(`Video not found for TMDB ID: ${tmdbId}`);
        return null;
      }

      // Find the translation by language code
      const translation = await this.prisma.translation.findFirst({
        where: {
          iso6391: iso639_1,
          iso31661: iso3166_1,
        },
      });

      if (!translation) {
        console.log(`Translation not found for language: ${language}`);
        return null;
      }

      // Check if this video has this translation
      const videoTranslation = await this.prisma.videoTranslation.findFirst({
        where: {
          videoId: video.id,
          translationId: translation.id,
        },
      });

      if (!videoTranslation) {
        console.log(
          `Video translation not found for video ${video.id} and translation ${translation.id}`,
        );
        return null;
      }

      console.log(`Found translation:`, translation);
      return translation;
    } catch (error) {
      console.error(
        `Failed to get TMDB translation for ${tmdbId} in ${language}:`,
        error,
      );
      return null;
    }
  }
}
