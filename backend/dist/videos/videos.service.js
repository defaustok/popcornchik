"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../db/prisma.service");
const torrents_service_1 = require("../torrents/torrents.service");
const imdb_service_1 = require("../imdb/imdb.service");
const tmdb_data_aggregator_service_1 = require("../imdb/tmdb-data-aggregator.service");
const child_process_1 = require("child_process");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const os = __importStar(require("os"));
let VideosService = class VideosService {
    prisma;
    torrentsService;
    imdbService;
    tmdbDataAggregator;
    constructor(prisma, torrentsService, imdbService, tmdbDataAggregator) {
        this.prisma = prisma;
        this.torrentsService = torrentsService;
        this.imdbService = imdbService;
        this.tmdbDataAggregator = tmdbDataAggregator;
    }
    extractInfoHash(id) {
        if (!id)
            return null;
        const str = String(id);
        if (str.startsWith('magnet:')) {
            const match = str.match(/xt=urn:btih:([a-fA-F0-9]{40})/);
            if (match)
                return match[1];
            const anyMatch = str.match(/xt=urn:btih:([^&]+)/);
            if (anyMatch)
                return anyMatch[1];
        }
        if (str.length === 40 && /^[a-fA-F0-9]+$/.test(str))
            return str;
        return null;
    }
    async retryWithBackoff(operation, maxRetries = 3, baseDelay = 1000, operationName = 'operation') {
        let lastError;
        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                return await operation();
            }
            catch (error) {
                lastError = error;
                if (attempt === maxRetries) {
                    console.error(`${operationName} failed after ${maxRetries + 1} attempts:`, error.message);
                    throw lastError;
                }
                const delay = baseDelay * Math.pow(2, attempt);
                console.warn(`${operationName} failed on attempt ${attempt + 1}, retrying in ${delay}ms:`, error.message);
                await new Promise((resolve) => setTimeout(resolve, delay));
            }
        }
        throw lastError;
    }
    async fetchTMDBDataWithRetry(imdbId) {
        return this.retryWithBackoff(async () => {
            console.log(`Fetching TMDB data for IMDB ID: ${imdbId}`);
            const searchData = await this.imdbService.findByImdbId(imdbId);
            if (!searchData ||
                (!searchData.movie_results?.length && !searchData.tv_results?.length)) {
                throw new Error(`No TMDB results found for IMDB ID: ${imdbId}`);
            }
            let tmdbId;
            let mediaType;
            if (searchData.movie_results && searchData.movie_results.length > 0) {
                tmdbId = searchData.movie_results[0].id;
                mediaType = 'movie';
            }
            else if (searchData.tv_results && searchData.tv_results.length > 0) {
                tmdbId = searchData.tv_results[0].id;
                mediaType = 'tv';
            }
            else {
                throw new Error('No movie or TV results found in TMDB data');
            }
            console.log(`Found TMDB ID: ${tmdbId}, Media Type: ${mediaType}`);
            const tmdbData = await this.tmdbDataAggregator.fetchCompleteData(tmdbId, mediaType);
            if (!tmdbData || !tmdbData.details || !tmdbData.details['en-US']) {
                throw new Error(`No comprehensive TMDB data available for TMDB ID: ${tmdbId}`);
            }
            return { tmdbData, tmdbId, mediaType };
        }, 3, 1000, 'TMDB data fetching');
    }
    async createVideo(ownerId, title, overview, isPublic = false, imdbId, magnetLinks) {
        if (imdbId) {
            const existingVideo = await this.prisma.video.findUnique({
                where: { imdbId },
            });
            if (existingVideo) {
                throw new Error('Video with this IMDB ID already exists');
            }
        }
        const videoData = {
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
        if (imdbId) {
            try {
                const { tmdbData, tmdbId, mediaType } = await this.fetchTMDBDataWithRetry(imdbId);
                const englishDetails = tmdbData.details['en-US'];
                const isMovie = mediaType === 'movie';
                const movieDetails = isMovie ? englishDetails : null;
                const tvDetails = !isMovie ? englishDetails : null;
                const updateData = {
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
                if (isMovie) {
                    updateData.runtime = movieDetails.runtime;
                    updateData.budget = movieDetails.budget;
                    updateData.revenue = movieDetails.revenue;
                }
                else {
                    updateData.runtime = tvDetails.episode_run_time?.[0];
                }
                await this.prisma.video.update({
                    where: { id: video.id },
                    data: updateData,
                });
                console.log(`Successfully updated video ${video.id} with comprehensive TMDB data`);
            }
            catch (error) {
                console.error(`Failed to fetch comprehensive TMDB data for IMDB ID ${imdbId}:`, error.message);
                if (error.stack) {
                    console.error('Error stack:', error.stack);
                }
            }
        }
        if (magnetLinks && magnetLinks.length) {
            for (const magnetUri of magnetLinks) {
                await this.addTorrentLinkWithMetadata(video.id, magnetUri);
            }
        }
        return this.getVideo(video.id);
    }
    async searchMoviesAndTV(query, type, page = 1, includeAdult = true, language = 'en-US') {
        return this.imdbService.searchMoviesAndTV(query, type, page, includeAdult, language);
    }
    async getVideo(id) {
        if (!id || isNaN(id) || id <= 0) {
            throw new Error('Invalid video ID');
        }
        return this.prisma.video.findUnique({
            where: { id },
            include: {
                owner: true,
                collection: true,
                torrents: { include: { torrent: true } },
                videos: true,
                images: { include: { image: true } },
                translations: { include: { translation: true } },
                alternativeTitles: true,
                cast: { include: { person: { include: { translations: true } } } },
                crew: { include: { person: { include: { translations: true } } } },
                genres: { include: { genre: { include: { translations: true } } } },
                keywords: { include: { keyword: true } },
                companies: { include: { company: true } },
                countries: { include: { country: true } },
                languages: { include: { language: true } },
                networks: { include: { network: { include: { translations: true } } } },
                seasons: { include: { episodes: true } },
                episodes: true,
                reviews: { include: { review: true } },
                watchProviders: { include: { provider: true } },
                releaseDates: true,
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
    async listMyVideos(ownerId) {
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
    async addTorrentLinkWithMetadata(videoId, magnetUri, label) {
        const infoHash = this.extractInfoHash(magnetUri);
        if (!infoHash) {
            throw new Error('Invalid magnet link');
        }
        let torrentMetadata = {};
        try {
            const torrent = await this.torrentsService.loadTorrentFromId(infoHash);
            if (torrent && torrent.files && torrent.files.length > 0) {
                const videoFiles = torrent.files
                    .filter((file) => /\.(mp4|mkv|avi|mov|wmv|flv|webm)$/i.test(file.name))
                    .sort((a, b) => b.length - a.length);
                const videoFile = videoFiles[0];
                if (videoFile) {
                    console.log(`Found video file: ${videoFile.name} (${videoFile.length} bytes)`);
                    try {
                        console.log('Extracting real video metadata using ffmpeg...');
                        const fileIndex = torrent.files.indexOf(videoFile);
                        const realMetadata = await this.extractMetadataFromTorrent(torrent, fileIndex);
                        torrentMetadata = {
                            name: torrent.name || videoFile.name,
                            size: videoFile.length,
                            format: this.extractFormat(videoFile.name),
                            resolution: realMetadata.video.width && realMetadata.video.height
                                ? `${realMetadata.video.width}x${realMetadata.video.height}`
                                : null,
                            quality: this.extractQuality(videoFile.name),
                            videoCodec: realMetadata.video.codec,
                            audioCodec: realMetadata.audio?.codec || null,
                            duration: realMetadata.duration,
                            bitrate: realMetadata.bitrate,
                            frameRate: realMetadata.video.frameRate,
                            audioChannels: realMetadata.audio?.channels || null,
                            subtitles: this.extractSubtitles(torrent.files),
                            languages: this.extractLanguages(videoFile.name),
                            videoBitrate: realMetadata.video.bitrate,
                            audioBitrate: realMetadata.audio?.bitrate || null,
                            pixelFormat: realMetadata.video.pixelFormat,
                            sampleRate: realMetadata.audio?.sampleRate || null,
                            audioTracks: realMetadata.audioTracks || [],
                            subtitleTracks: realMetadata.subtitleTracks || [],
                        };
                        console.log('Successfully extracted video metadata:', {
                            duration: realMetadata.duration,
                            resolution: `${realMetadata.video.width}x${realMetadata.video.height}`,
                            videoCodec: realMetadata.video.codec,
                            frameRate: realMetadata.video.frameRate,
                        });
                    }
                    catch (ffmpegError) {
                        console.warn('FFmpeg metadata extraction failed, falling back to filename parsing:', ffmpegError.message);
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
        }
        catch (error) {
            console.warn('Failed to extract torrent metadata:', error.message);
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
        const existingTorrentLinks = await this.prisma.videoTorrentLink.findMany({
            where: {
                videoId: videoId,
            },
            include: {
                torrent: true,
            },
        });
        const existingTorrent = existingTorrentLinks.find((link) => link.torrent.infoHash === infoHash);
        if (existingTorrent) {
            console.log(`Torrent already exists for video ${videoId} with infoHash: ${infoHash}`);
            return this.getVideo(videoId);
        }
        try {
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
        }
        catch (error) {
            console.error('Database error creating torrent link:', error);
            if (error.code === 'P2002') {
                console.log(`Concurrent torrent creation detected for video ${videoId}`);
                return this.getVideo(videoId);
            }
            throw new Error(`Failed to create torrent link: ${error.message}`);
        }
        return this.getVideo(videoId);
    }
    extractFormat(filename) {
        const match = filename.match(/\.([^.]+)$/);
        return match ? match[1].toLowerCase() : null;
    }
    async extractVideoMetadata(videoPath) {
        return new Promise((resolve, reject) => {
            const ffprobe = (0, child_process_1.spawn)('ffprobe', [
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
                    const videoStream = data.streams.find((stream) => stream.codec_type === 'video');
                    const audioStreams = data.streams.filter((stream) => stream.codec_type === 'audio');
                    const subtitleStreams = data.streams.filter((stream) => stream.codec_type === 'subtitle');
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
                        audio: audioStreams.length > 0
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
                        audioTracks: audioStreams.map((stream) => ({
                            language: stream.tags?.language || 'und',
                            title: stream.tags?.title || null,
                            codec: stream.codec_name || null,
                            channels: stream.channels || null,
                            bitrate: stream.bit_rate ? Number(stream.bit_rate) : null,
                            sampleRate: stream.sample_rate
                                ? Number(stream.sample_rate)
                                : null,
                        })),
                        subtitleTracks: subtitleStreams.map((stream) => ({
                            language: stream.tags?.language || 'und',
                            title: stream.tags?.title || null,
                            format: stream.codec_name || null,
                            forced: stream.disposition?.forced === 1,
                        })),
                    };
                    resolve(metadata);
                }
                catch (error) {
                    reject(new Error(`Failed to parse ffprobe output: ${error.message}`));
                }
            });
            ffprobe.on('error', (error) => {
                reject(new Error(`Failed to spawn ffprobe: ${error.message}`));
            });
        });
    }
    parseFrameRate(frameRateStr) {
        if (!frameRateStr)
            return null;
        if (frameRateStr.includes('/')) {
            const [numerator, denominator] = frameRateStr.split('/').map(Number);
            return denominator !== 0 ? numerator / denominator : null;
        }
        return parseFloat(frameRateStr) || null;
    }
    async extractMetadataFromTorrent(torrent, fileIndex) {
        const tempDir = path.join(os.tmpdir(), 'video-metadata-' + Date.now());
        const tempFile = path.join(tempDir, 'sample.mp4');
        try {
            await fs.promises.mkdir(tempDir, { recursive: true });
            const file = torrent.files[fileIndex];
            if (!file) {
                throw new Error('File not found in torrent');
            }
            const sampleSize = Math.min(5 * 1024 * 1024, file.length);
            console.log(`Downloading first ${sampleSize} bytes of ${file.name} for metadata extraction...`);
            const writeStream = fs.createWriteStream(tempFile);
            const readStream = file.createReadStream({
                start: 0,
                end: sampleSize - 1,
            });
            await new Promise((resolve, reject) => {
                readStream.pipe(writeStream);
                readStream.on('error', reject);
                writeStream.on('error', reject);
                writeStream.on('finish', resolve);
            });
            console.log('Extracting metadata using ffprobe...');
            const metadata = await this.extractVideoMetadata(tempFile);
            return metadata;
        }
        catch (error) {
            console.error('Failed to extract metadata from torrent:', error);
            throw error;
        }
        finally {
            try {
                if (fs.existsSync(tempFile)) {
                    await fs.promises.unlink(tempFile);
                }
                await fs.promises.rmdir(tempDir);
            }
            catch (cleanupError) {
                console.warn('Failed to clean up temp files:', cleanupError);
            }
        }
    }
    extractResolution(filename) {
        const patterns = [
            /(\d{3,4}p)/i,
            /(\d{3,4}x\d{3,4})/i,
            /(4K|UHD|HDR)/i,
            /(720p|1080p|1440p|2160p)/i,
        ];
        for (const pattern of patterns) {
            const match = filename.match(pattern);
            if (match)
                return match[1];
        }
        return null;
    }
    extractQuality(filename) {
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
        return (qualities.find((q) => upperFilename.includes(q.toUpperCase())) || null);
    }
    extractVideoCodec(filename) {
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
    extractAudioCodec(filename) {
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
    extractSubtitles(files) {
        const subtitleFiles = files.filter((file) => /\.(srt|sub|ass|ssa|vtt)$/i.test(file.name));
        return subtitleFiles.map((f) => f.name);
    }
    extractLanguages(filename) {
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
    async addTorrentLink(videoId, magnetUri, label) {
        return this.addTorrentLinkWithMetadata(videoId, magnetUri, label);
    }
    async removeTorrentLink(videoId, linkId) {
        await this.prisma.videoTorrentLink.delete({ where: { id: linkId } });
        return this.getVideo(videoId);
    }
    async updateVideo(videoId, ownerId, data) {
        const video = await this.getVideo(videoId);
        if (!video)
            throw new Error('Video not found');
        if (video.ownerId !== ownerId)
            throw new Error('Forbidden');
        return this.prisma.video.update({
            where: { id: videoId },
            data: {
                originalTitle: typeof data.title === 'string' ? data.title : undefined,
                isPublic: typeof data.isPublic === 'boolean' ? data.isPublic : undefined,
            },
            include: { torrents: true },
        });
    }
    async deleteVideo(videoId, ownerId) {
        const video = await this.getVideo(videoId);
        if (!video)
            throw new Error('Video not found');
        if (video.ownerId !== ownerId)
            throw new Error('Forbidden');
        await this.prisma.videoTorrentLink.deleteMany({ where: { videoId } });
        await this.prisma.video.delete({ where: { id: videoId } });
        return { success: true };
    }
    async addTorrentsToExistingVideo(videoId, ownerId, magnetLinks) {
        const video = await this.getVideo(videoId);
        if (!video)
            throw new Error('Video not found');
        if (video.ownerId !== ownerId)
            throw new Error('Forbidden');
        for (const magnetUri of magnetLinks) {
            await this.addTorrentLinkWithMetadata(videoId, magnetUri);
        }
        return this.getVideo(videoId);
    }
    torrentVotes = new Map();
    async upvoteTorrent(torrentLinkId) {
        const torrentLink = await this.prisma.videoTorrentLink.findUnique({
            where: { id: torrentLinkId },
        });
        if (!torrentLink) {
            throw new Error('Torrent link not found');
        }
        if (!this.torrentVotes.has(torrentLinkId)) {
            this.torrentVotes.set(torrentLinkId, { upvotes: 0, downvotes: 0 });
        }
        const votes = this.torrentVotes.get(torrentLinkId);
        votes.upvotes++;
        console.log(`Upvoted torrent link ${torrentLinkId}: ${votes.upvotes} upvotes, ${votes.downvotes} downvotes`);
        return {
            id: torrentLinkId,
            upvotes: votes.upvotes,
            downvotes: votes.downvotes,
            score: votes.upvotes - votes.downvotes,
        };
    }
    async downvoteTorrent(torrentLinkId) {
        const torrentLink = await this.prisma.videoTorrentLink.findUnique({
            where: { id: torrentLinkId },
        });
        if (!torrentLink) {
            throw new Error('Torrent link not found');
        }
        if (!this.torrentVotes.has(torrentLinkId)) {
            this.torrentVotes.set(torrentLinkId, { upvotes: 0, downvotes: 0 });
        }
        const votes = this.torrentVotes.get(torrentLinkId);
        votes.downvotes++;
        console.log(`Downvoted torrent link ${torrentLinkId}: ${votes.upvotes} upvotes, ${votes.downvotes} downvotes`);
        return {
            id: torrentLinkId,
            upvotes: votes.upvotes,
            downvotes: votes.downvotes,
            score: votes.upvotes - votes.downvotes,
        };
    }
    async getTorrentVotes(torrentLinkId) {
        const torrentLink = await this.prisma.videoTorrentLink.findUnique({
            where: { id: torrentLinkId },
        });
        if (!torrentLink) {
            throw new Error('Torrent link not found');
        }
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
    async getTMDBTranslation(tmdbId, language) {
        try {
            const [iso639_1, iso3166_1 = 'US'] = language.split('-');
            console.log(`getTMDBTranslation: tmdbId=${tmdbId}, language=${language}, iso639_1=${iso639_1}, iso3166_1=${iso3166_1}`);
            const video = await this.prisma.video.findFirst({
                where: { tmdbId },
            });
            if (!video) {
                console.log(`Video not found for TMDB ID: ${tmdbId}`);
                return null;
            }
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
            const videoTranslation = await this.prisma.videoTranslation.findFirst({
                where: {
                    videoId: video.id,
                    translationId: translation.id,
                },
            });
            if (!videoTranslation) {
                console.log(`Video translation not found for video ${video.id} and translation ${translation.id}`);
                return null;
            }
            console.log(`Found translation:`, translation);
            return translation;
        }
        catch (error) {
            console.error(`Failed to get TMDB translation for ${tmdbId} in ${language}:`, error);
            return null;
        }
    }
};
exports.VideosService = VideosService;
exports.VideosService = VideosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        torrents_service_1.TorrentsService,
        imdb_service_1.ImdbService,
        tmdb_data_aggregator_service_1.TMDBDataAggregatorService])
], VideosService);
//# sourceMappingURL=videos.service.js.map