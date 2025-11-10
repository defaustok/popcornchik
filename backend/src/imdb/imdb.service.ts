import { Injectable } from '@nestjs/common';
import { PrismaService } from '../db/prisma.service';
import { TMDBDataAggregatorService } from './tmdb-data-aggregator.service';
import { TMDBDetailsService } from './services/tmdb-details.service';
import { TMDBCreditsService } from './services/tmdb-credits.service';
import { TMDBStorageService } from './services/tmdb-storage.service';
import { CreditsResponse } from 'moviedb-promise';
import {
  TMDBEnrichedData,
  TMDBMediaType,
  TMDBFetchResult,
  TMDBCast,
  TMDBCrew,
  TMDBMovieDetails,
  TMDBTVDetails,
  TMDBCredits,
  TMDBSearchResponse,
  TMDBMovieSearchResult,
  TMDBTVSearchResult,
  TMDBFindResponse,
  TMDBPersonDetails,
} from './types/tmdb.types';

@Injectable()
export class ImdbService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tmdbDataAggregator: TMDBDataAggregatorService,
    private readonly tmdbDetailsService: TMDBDetailsService,
    private readonly tmdbCreditsService: TMDBCreditsService,
    private readonly tmdbStorageService: TMDBStorageService,
  ) {}

  /**
   * Fetch movie details from TMDB API
   */
  async getMovieDetails(
    tmdbId: number,
    language: string = 'en-US',
  ): Promise<TMDBMovieDetails> {
    try {
      const details = await this.tmdbDetailsService.fetchDetails(
        tmdbId,
        'movie',
        language,
      );
      return details as TMDBMovieDetails;
    } catch (error) {
      throw new Error(`Failed to fetch movie details: ${error.message}`);
    }
  }

  /**
   * Fetch movie credits from TMDB API
   */
  async getMovieCredits(
    tmdbId: number,
    language: string = 'en-US',
  ): Promise<CreditsResponse> {
    try {
      return await this.tmdbCreditsService.fetchCredits(
        tmdbId,
        'movie',
        language,
      );
    } catch (error) {
      throw new Error(`Failed to fetch movie credits: ${error.message}`);
    }
  }

  /**
   * Fetch TV show details from TMDB API
   */
  async getTVDetails(
    tmdbId: number,
    language: string = 'en-US',
  ): Promise<TMDBTVDetails> {
    try {
      return await this.tmdbDetailsService.fetchDetails(tmdbId, 'tv', language);
    } catch (error) {
      throw new Error(`Failed to fetch TV details: ${error.message}`);
    }
  }

  /**
   * Fetch TV show credits from TMDB API
   */
  async getTVCredits(
    tmdbId: number,
    language: string = 'en-US',
  ): Promise<CreditsResponse> {
    try {
      return await this.tmdbCreditsService.fetchCredits(tmdbId, 'tv', language);
    } catch (error) {
      throw new Error(`Failed to fetch TV credits: ${error.message}`);
    }
  }

  /**
   * Search for movies and TV shows using TMDB API
   */
  async searchMoviesAndTV(
    query: string,
    type?: 'movie' | 'tv' | 'multi',
    page: number = 1,
    includeAdult: boolean = true,
    language: string = 'en-US',
  ): Promise<{
    results: (TMDBMovieSearchResult | TMDBTVSearchResult)[];
    totalPages: number;
    totalResults: number;
    page: number;
  }> {
    try {
      // Build search URL based on type
      let searchUrl: string;

      if (!process.env.TMDB_API_KEY) {
        throw new Error('TMDB API key is not configured');
      }

      const params = new URLSearchParams({
        api_key: process.env.TMDB_API_KEY,
        query: query,
        page: page.toString(),
        include_adult: includeAdult.toString(),
        language: language,
      });

      if (type && type !== 'multi') {
        searchUrl = `https://api.themoviedb.org/3/search/${type}?${params.toString()}`;
      } else {
        searchUrl = `https://api.themoviedb.org/3/search/multi?${params.toString()}`;
      }

      const response = await fetch(searchUrl);
      const data: TMDBSearchResponse = await response.json();

      if (!data.results || data.results.length === 0) {
        return {
          results: [],
          totalPages: 0,
          totalResults: 0,
          page: 1,
        };
      }

      // Filter and format results
      const formattedResults = data.results
        .filter((item) => {
          // For movie-specific searches, accept items without media_type field
          if (type === 'movie') {
            return !item.media_type || item.media_type === 'movie';
          }
          // For TV-specific searches, accept items without media_type field
          if (type === 'tv') {
            return !item.media_type || item.media_type === 'tv';
          }
          // For multi searches, only accept items with explicit media_type
          return item.media_type === 'movie' || item.media_type === 'tv';
        })
        .map((item) => {
          // Determine the media type for formatting
          const itemType = item.media_type || type;

          if (itemType === 'movie') {
            const movieItem = item as TMDBMovieSearchResult;
            return {
              id: movieItem.id,
              imdbId: null, // Will be fetched separately if needed
              originalTitle: movieItem.original_title || movieItem.title,
              description: movieItem.overview,
              releaseDate: movieItem.release_date,
              posterPath: movieItem.poster_path,
              backdropPath: movieItem.backdrop_path,
              voteAverage: movieItem.vote_average,
              voteCount: movieItem.vote_count,
              type: 'movie' as const,
              popularity: movieItem.popularity,
              genreIds: movieItem.genre_ids || [],
            };
          } else if (itemType === 'tv') {
            const tvItem = item as TMDBTVSearchResult;
            return {
              id: tvItem.id,
              imdbId: null, // Will be fetched separately if needed
              originalTitle: tvItem.original_name || tvItem.name,
              description: tvItem.overview,
              releaseDate: tvItem.first_air_date,
              posterPath: tvItem.poster_path,
              backdropPath: tvItem.backdrop_path,
              voteAverage: tvItem.vote_average,
              voteCount: tvItem.vote_count,
              type: 'tv' as const,
              popularity: tvItem.popularity,
              genreIds: tvItem.genre_ids || [],
            };
          }
          return null;
        })
        .filter(Boolean);

      return {
        results: formattedResults.filter(
          (result) => result !== null,
        ) as unknown as (TMDBMovieSearchResult | TMDBTVSearchResult)[],
        totalPages: data.total_pages,
        totalResults: data.total_results,
        page: data.page,
      };
    } catch (error) {
      throw new Error(`Failed to search movies/TV: ${error.message}`);
    }
  }

  /**
   * Find TMDB content by IMDb ID
   */
  async findByImdbId(
    imdbId: string,
    language: string = 'en-US',
  ): Promise<TMDBFindResponse> {
    try {
      if (!process.env.TMDB_API_KEY) {
        throw new Error('TMDB API key is not configured');
      }

      const searchResponse = await fetch(
        `https://api.themoviedb.org/3/find/${imdbId}?api_key=${process.env.TMDB_API_KEY}&external_source=imdb_id&language=${language}`,
      );
      const searchData: TMDBFindResponse = await searchResponse.json();

      let tmdbData: TMDBMovieSearchResult | TMDBTVSearchResult | null = null;
      let mediaType: 'movie' | 'tv' | null = null;
      let tmdbId: number | null = null;

      if (searchData.movie_results && searchData.movie_results.length > 0) {
        tmdbData = searchData.movie_results[0];
        mediaType = 'movie';
        tmdbId = tmdbData?.id ?? null;
      } else if (searchData.tv_results && searchData.tv_results.length > 0) {
        tmdbData = searchData.tv_results[0];
        mediaType = 'tv';
        tmdbId = tmdbData?.id ?? null;
      }

      return searchData;
    } catch (error) {
      throw new Error(
        `Failed to find TMDB content by IMDb ID: ${error.message}`,
      );
    }
  }

  /**
   * Get video by IMDb ID
   */
  async getVideoByImdbId(imdbId: string) {
    return this.prisma.video.findUnique({
      where: { imdbId },
      include: { torrents: true },
    });
  }

  /**
   * Create or update video with IMDb ID and optional TMDB enrichment
   */
  async createOrUpdateVideoWithImdb(
    ownerId: number,
    imdbId: string,
    magnetLinks?: string[],
  ) {
    // First try to fetch TMDB data using IMDb ID
    let tmdbData: TMDBMovieSearchResult | TMDBTVSearchResult | null = null;
    let mediaType: 'movie' | 'tv' | null = null;
    let tmdbId: number | null = null;

    try {
      // Try to find the movie/TV show by IMDb ID
      const searchResponse = await fetch(
        `https://api.themoviedb.org/3/find/${imdbId}?api_key=${process.env.TMDB_API_KEY}&external_source=imdb_id`,
      );
      const searchData: TMDBFindResponse = await searchResponse.json();

      if (searchData.movie_results && searchData.movie_results.length > 0) {
        tmdbData = searchData.movie_results[0];
        mediaType = 'movie';
        tmdbId = tmdbData?.id ?? null;
      } else if (searchData.tv_results && searchData.tv_results.length > 0) {
        tmdbData = searchData.tv_results[0];
        mediaType = 'tv';
        tmdbId = tmdbData?.id ?? null;
      }

      if (tmdbId && mediaType) {
        //console.log(`Found TMDB ${mediaType} with ID ${tmdbId} for IMDb ID ${imdbId}`);
      }
    } catch (error) {
      console.error(
        `Failed to fetch TMDB data for IMDb ID ${imdbId}: ${error.message}`,
      );
    }

    // Check if video with this IMDB ID already exists
    let video = await this.getVideoByImdbId(imdbId);

    if (video) {
      // Video exists, update with TMDB data if available and add torrents if provided
      if (tmdbId && mediaType) {
        try {
          const enrichedData = await this.enrichVideoWithTMDBData(
            video.id,
            tmdbId,
            mediaType,
          );

          // Update video with enriched data
          video = await this.prisma.video.update({
            where: { id: video.id },
            data: {
              ...(enrichedData.tmdbId && { tmdbId: enrichedData.tmdbId }),
              ...(enrichedData.originalTitle && {
                originalTitle: enrichedData.originalTitle,
              }),
              ...(enrichedData.releaseDate && {
                releaseDate: enrichedData.releaseDate,
              }),
              ...(enrichedData.voteAverage && {
                voteAverage: enrichedData.voteAverage,
              }),
              ...(enrichedData.voteCount && {
                voteCount: enrichedData.voteCount,
              }),
              ...(enrichedData.popularity && {
                popularity: enrichedData.popularity,
              }),
              ...(enrichedData.runtime && { runtime: enrichedData.runtime }),

              ...(enrichedData.status && { status: enrichedData.status }),
              ...(enrichedData.budget && { budget: enrichedData.budget }),
              ...(enrichedData.revenue && { revenue: enrichedData.revenue }),
            },
            include: { torrents: true, cast: true, crew: true },
          });

          //console.log(`Enriched existing video ${video?.id} with TMDB data`);
        } catch (error) {
          console.error(
            `Failed to enrich existing video with TMDB data: ${error.message}`,
          );
        }
      }

      // Add torrents if provided
      if (magnetLinks && magnetLinks.length > 0 && video) {
        for (const magnetUri of magnetLinks) {
          await this.addTorrentLinkWithMetadata(video.id, magnetUri);
        }
      }
    } else {
      // Create new video with TMDB enrichment if available
      if (tmdbId && mediaType) {
        // Use the enriched creation method
        video = await this.createVideoWithTMDBEnrichment(
          ownerId,
          tmdbData
            ? ('title' in tmdbData
                ? tmdbData.title
                : (tmdbData as TMDBTVSearchResult).name) || 'Unknown Title'
            : 'Unknown Title',
          tmdbData?.overview || undefined,
          false, // isPublic
          imdbId,
          magnetLinks,
          tmdbId,
          mediaType,
        );
      } else {
        // Fallback to basic creation without TMDB data
        video = await this.prisma.video.create({
          data: {
            ownerId,
            originalTitle: 'Unknown Title',
            isPublic: false,
            imdbId,
          },
          include: { torrents: true },
        });

        // Add torrents if provided
        if (magnetLinks && magnetLinks.length > 0) {
          for (const magnetUri of magnetLinks) {
            await this.addTorrentLinkWithMetadata(video.id, magnetUri);
          }
        }
      }
    }

    if (!video) {
      throw new Error('Failed to create or update video');
    }

    return this.prisma.video.findUnique({
      where: { id: video.id },
      include: { torrents: true, cast: true, crew: true },
    });
  }

  /**
   * Create or update video with TMDB enrichment
   */
  public async createVideoWithTMDBEnrichment(
    ownerId: number,
    originalTitle: string,
    description?: string,
    isPublic = false,
    imdbId?: string,
    magnetLinks?: string[],
    tmdbId?: number,
    mediaType?: 'movie' | 'tv',
  ) {
    // Check if IMDB ID already exists
    if (imdbId) {
      const existingVideo = await this.getVideoByImdbId(imdbId);
      if (existingVideo) {
        throw new Error('Video with this IMDB ID already exists');
      }
    }

    // If we have TMDB ID and media type, fetch detailed data
    let enrichedData: any = {};
    let completeData: any = null;
    if (tmdbId && mediaType) {
      try {
        // Use TMDB data aggregator to fetch comprehensive multi-language data
        //console.log(`Fetching complete TMDB data for ${mediaType} ID: ${tmdbId}`);
        completeData = await this.tmdbDataAggregator.fetchCompleteData(
          tmdbId,
          mediaType,
        );

        // Extract the main language data (English) for the video creation
        const mainLanguageData = completeData.details['en-US'];
        const mainCredits = completeData.credits['en-US'];

        enrichedData = {
          ...mainLanguageData,
          credits: mainCredits,
        };

        //console.log(`Enriched video data from TMDB aggregator: ${JSON.stringify(enrichedData, null, 2)}`);
        //console.log(`Stored complete multi-language data for ${mediaType} ID: ${tmdbId}`);
      } catch (error) {
        console.error(
          `Failed to enrich video with TMDB data aggregator: ${error.message}`,
        );
        // Fallback to basic TMDB API calls if aggregator fails
        try {
          if (mediaType === 'movie') {
            const movieDetails = await this.getMovieDetails(tmdbId);
            const movieCredits = await this.getMovieCredits(tmdbId);
            enrichedData = {
              ...movieDetails,
              credits: movieCredits,
            } as any;
          } else {
            const tvDetails = await this.getTVDetails(tmdbId);
            const tvCredits = await this.getTVCredits(tmdbId);
            enrichedData = {
              ...tvDetails,
              credits: tvCredits,
            } as any;
          }
          //console.log(`Fallback: Enriched video data from basic TMDB API: ${JSON.stringify(enrichedData, null, 2)}`);
        } catch (fallbackError) {
          console.error(`Fallback also failed: ${fallbackError.message}`);
        }
      }
    }

    // Handle collection data for movies
    let collectionId: number | null = null;
    const belongsToCollection =
      enrichedData.belongsToCollection || enrichedData.belongs_to_collection;
    if (belongsToCollection) {
      const collection = await this.prisma.collection.upsert({
        where: { tmdbId: belongsToCollection.id },
        update: {
          name: belongsToCollection.name,
          posterPath: belongsToCollection.poster_path,
          backdropPath: belongsToCollection.backdrop_path,
        },
        create: {
          tmdbId: belongsToCollection.id,
          name: belongsToCollection.name,
          posterPath: belongsToCollection.poster_path,
          backdropPath: belongsToCollection.backdrop_path,
        },
      });
      collectionId = collection.id;
    }

    // Create video with enriched data
    const enrichedDataAny = enrichedData;
    const videoData: any = {
      ownerId,
      originalTitle:
        enrichedDataAny.title ||
        enrichedDataAny.name ||
        enrichedData.originalTitle ||
        enrichedDataAny.originalName ||
        originalTitle,
      isPublic,
      // Add TMDB fields if available
      ...(tmdbId && { tmdbId }),
      ...(mediaType && { mediaType }),
      ...(enrichedData.releaseDate && {
        releaseDate: enrichedData.releaseDate,
      }),
      ...(enrichedData.posterPath && { posterPath: enrichedData.posterPath }),
      ...(enrichedData.backdropPath && {
        backdropPath: enrichedData.backdropPath,
      }),
      ...(enrichedData.voteAverage && {
        voteAverage: enrichedData.voteAverage,
      }),
      ...(enrichedData.voteCount && { voteCount: enrichedData.voteCount }),
      ...(enrichedData.popularity && { popularity: enrichedData.popularity }),
      ...(enrichedDataAny.runtime && { runtime: enrichedDataAny.runtime }),
      ...(enrichedData.status && { status: enrichedData.status }),
      ...(enrichedData.budget && {
        budget: enrichedData.budget,
      }),
      ...(enrichedData.revenue && {
        revenue: enrichedData.revenue,
      }),
      // New fields
      ...(enrichedData.adult !== undefined && {
        adult: enrichedData.adult,
      }),
      ...(enrichedData.video !== undefined && {
        video: enrichedData.video,
      }),
      ...(collectionId !== null && { collectionId }),
      // Prioritize enrichedData.imdbId over the function parameter
      ...((enrichedData.imdbId || imdbId) && {
        imdbId: enrichedData.imdbId || imdbId,
      }),
    };

    const video = await this.prisma.video.create({
      data: videoData,
      include: { cast: true, crew: true },
    });

    // Ensure VideoCollection join record exists when video belongs to a collection
    if (collectionId !== null) {
      await this.prisma.videoCollection.upsert({
        where: {
          videoId_collectionId: {
            videoId: video.id,
            collectionId,
          },
        },
        update: {},
        create: {
          videoId: video.id,
          collectionId,
        },
      });

      // Also ensure CollectionPart exists with correct order by re-fetching collection details
      try {
        // Re-run collection fetch & store so CollectionPart gets upserted now that the video exists
        await this.tmdbDataAggregator.fetchAndStoreCollectionData(
          (belongsToCollection as any).id,
          'en-US',
        );
      } catch (err) {
        console.error(
          `Failed to upsert CollectionPart for video ${video.id}: ${err?.message}`,
        );
      }
    }

    // Save credits if we have them
    const creditsData = enrichedData.credits;
    if (creditsData && creditsData.cast && creditsData.cast.length > 0) {
      try {
        await this.saveVideoCredits(video.id, creditsData, mediaType);
        //console.log(`Saved ${creditsData.cast.length + (creditsData.crew ? creditsData.crew.length : 0)} credits for video ${video.id}`);
      } catch (error) {
        console.error(`Failed to save video credits: ${error.message}`);
      }
    }

    // Store complete multi-language TMDB data if we fetched comprehensive data
    if (tmdbId && mediaType && completeData) {
      try {
        //console.log(`Storing complete TMDB data for video ${video.id} (${mediaType} ID: ${tmdbId})`);
        await this.tmdbStorageService.storeCompleteData(
          tmdbId,
          mediaType,
          completeData,
        );
        //console.log(`Successfully stored complete TMDB data for video ${video.id}`);
      } catch (error) {
        console.error(`Failed to store complete TMDB data: ${error.message}`);
      }
    }

    // Add torrents if provided
    if (magnetLinks && magnetLinks.length > 0) {
      for (const magnetUri of magnetLinks) {
        await this.addTorrentLinkWithMetadata(video.id, magnetUri);
      }
    }

    return this.prisma.video.findUnique({
      where: { id: video.id },
      include: { torrents: true, cast: true, crew: true },
    });
  }

  /**
   * Add torrent link with metadata
   */
  private async addTorrentLinkWithMetadata(
    videoId: number,
    magnetUri: string,
    label?: string,
  ) {
    const infoHash = this.extractInfoHash(magnetUri);

    if (!infoHash) {
      throw new Error('Invalid magnet link');
    }

    // First, create or find the torrent
    let torrent = await this.prisma.torrent.findUnique({
      where: { infoHash: infoHash },
    });

    if (!torrent) {
      torrent = await this.prisma.torrent.create({
        data: {
          infoHash: infoHash,
          name: label || infoHash,
          size: BigInt(0),
        },
      });
    }

    // Check if the link already exists
    const existingLink = await this.prisma.videoTorrentLink.findUnique({
      where: {
        videoId_torrentId: {
          videoId: videoId,
          torrentId: torrent.id,
        },
      },
    });

    if (existingLink) {
      //console.log(`Torrent link already exists for video ${videoId} and torrent ${torrent.id}`);
      return;
    }

    try {
      await this.prisma.videoTorrentLink.create({
        data: {
          videoId: videoId,
          torrentId: torrent.id,
        },
      });
    } catch (error) {
      console.error('Database error creating torrent link:', error);
      throw new Error(`Failed to create torrent link: ${error.message}`);
    }
  }

  /**
   * Extract info hash from magnet URI
   */
  private extractInfoHash(magnetUri: string): string | null {
    const match = magnetUri.match(/xt=urn:btih:([a-fA-F0-9]{40})/);
    return match ? match[1] : null;
  }

  /**
   * Enrich video data with detailed TMDB information
   */
  async enrichVideoWithTMDBData(
    videoId: number,
    tmdbId: number,
    mediaType: 'movie' | 'tv',
    language: string = 'en-US',
  ) {
    try {
      let detailsData;
      let creditsData;

      if (mediaType === 'movie') {
        detailsData = await this.getMovieDetails(tmdbId, language);
        creditsData = await this.getMovieCredits(tmdbId, language);
      } else {
        detailsData = await this.getTVDetails(tmdbId, language);
        creditsData = await this.getTVCredits(tmdbId, language);
      }

      // Handle collection data for movies
      let collectionId: number | null = null;
      if (mediaType === 'movie' && detailsData.belongs_to_collection) {
        // Use the comprehensive collection fetching logic
        await this.tmdbDataAggregator.fetchAndStoreCollectionData(
          detailsData.belongs_to_collection.id,
          language,
        );
        
        // Get the collection ID from the database
        const collection = await this.prisma.collection.findUnique({
          where: { tmdbId: detailsData.belongs_to_collection.id },
        });
        
        if (collection) {
          collectionId = collection.id;
        }
      }

      // Update video with detailed information
      const updatedVideo = await this.prisma.video.update({
        where: { id: videoId },
        data: {
          tmdbId,
          originalTitle:
            mediaType === 'movie'
              ? detailsData.original_title
              : detailsData.original_name,
          releaseDate:
            mediaType === 'movie'
              ? detailsData.release_date
              : detailsData.first_air_date,
          voteAverage: detailsData.vote_average,
          voteCount: detailsData.vote_count,
          popularity: detailsData.popularity,
          runtime:
            mediaType === 'movie'
              ? detailsData.runtime
              : detailsData.episode_run_time?.[0] || null,
          status: detailsData.status,
          budget: detailsData.budget ? BigInt(detailsData.budget) : null,
          revenue: detailsData.revenue ? BigInt(detailsData.revenue) : null,
          // New fields
          adult: detailsData.adult || false,
          video: detailsData.video || false,
          collectionId: collectionId,
          imdbId: (detailsData as TMDBMovieDetails).imdb_id || undefined,
        },
      });

      return updatedVideo;
    } catch (error) {
      console.error(`Failed to enrich video ${videoId} with TMDB data:`, error);
      throw error;
    }
  }

  /**
   * Create or update person in database
   */
  async createOrUpdatePerson(personData: TMDBCast | TMDBCrew) {
    try {
      return await this.prisma.person.upsert({
        where: { tmdbId: personData.id },
        update: {
          profilePath: personData.profile_path,
          popularity: (personData as any).popularity,
        },
        create: {
          tmdbId: personData.id,
          profilePath: personData.profile_path,
          popularity: (personData as any).popularity,
        },
      });
    } catch (error) {
      console.error(`Failed to create/update person ${personData.id}:`, error);
      throw error;
    }
  }

  /**
   * Save video credits to database
   */
  async saveVideoCredits(
    videoId: number,
    creditsData: TMDBCredits,
    mediaType: 'movie' | 'tv' = 'movie',
  ) {
    try {
      const cast = creditsData.cast || [];
      const crew = creditsData.crew || [];

      // Process cast members
      for (const castMember of cast) {
        try {
          // Create or update person
          const person = await this.createOrUpdatePerson(castMember);

          // Create video cast
          await this.prisma.videoCast.create({
            data: {
              videoId,
              personId: person.id,
              character: castMember.character,
              order: castMember.order,
            },
          });
        } catch (error) {
          console.error(
            `Failed to save cast credit for person ${castMember.id}:`,
            error,
          );
        }
      }

      // Process crew members
      for (const crewMember of crew) {
        try {
          // Create or update person
          const person = await this.createOrUpdatePerson(crewMember);

          // Create video crew
          await this.prisma.videoCrew.create({
            data: {
              videoId,
              personId: person.id,
              department: crewMember.department,
              job: crewMember.job,
            },
          });
        } catch (error) {
          console.error(
            `Failed to save crew credit for person ${crewMember.id}:`,
            error,
          );
        }
      }

      //console.log(`Saved ${cast.length} cast and ${crew.length} crew credits for video ${videoId}`);
    } catch (error) {
      console.error(
        `Failed to save video credits for video ${videoId}:`,
        error,
      );
      throw error;
    }
  }

  /**
   * Fetch IMDb data for torrent (moved from torrents service)
   */
  private imdbCache = new Map<string, TMDBFetchResult>();

  async fetchIMDBData(torrentName: string): Promise<TMDBFetchResult> {
    try {
      // Create a cache key from the torrent name
      const key = `imdb_data_${torrentName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;

      // Check cache first
      if (this.imdbCache.has(key)) {
        return this.imdbCache.get(key)!;
      }

      // Extract title and year from torrent name
      const titleMatch = torrentName.match(/^(.+?)\s*\.\s*(\d{4})/);
      const title = titleMatch
        ? titleMatch[1].replace(/\./g, ' ').trim()
        : torrentName.replace(/\./g, ' ').trim();
      const year = titleMatch ? parseInt(titleMatch[2]) : null;

      if (!process.env.TMDB_API_KEY) {
        const result: TMDBFetchResult = {
          success: false,
          error: 'TMDB API key not configured',
        };
        this.imdbCache.set(key, result);
        return result;
      }

      // Search for the movie/TV show
      const searchUrl = `https://api.themoviedb.org/3/search/multi?api_key=${process.env.TMDB_API_KEY}&query=${encodeURIComponent(title)}${year ? `&year=${year}` : ''}`;
      const searchResponse = await fetch(searchUrl);
      const searchData: TMDBSearchResponse = await searchResponse.json();

      if (!searchData.results || searchData.results.length === 0) {
        const result: TMDBFetchResult = {
          success: false,
          error: 'No results found',
        };
        this.imdbCache.set(key, result);
        return result;
      }

      // Find the best match
      let bestMatch = searchData.results[0];
      if (year) {
        const yearMatch = searchData.results.find(
          (result: TMDBMovieSearchResult | TMDBTVSearchResult) => {
            const releaseYear =
              'release_date' in result && result.release_date
                ? new Date(result.release_date).getFullYear()
                : null;
            const firstAirYear =
              'first_air_date' in result && result.first_air_date
                ? new Date(result.first_air_date).getFullYear()
                : null;
            return releaseYear === year || firstAirYear === year;
          },
        );
        if (yearMatch) {
          bestMatch = yearMatch;
        }
      }

      // Fetch detailed information
      const mediaType = bestMatch.media_type;
      const detailUrl = `https://api.themoviedb.org/3/${mediaType}/${bestMatch.id}?api_key=${process.env.TMDB_API_KEY}`;
      const detailResponse = await fetch(detailUrl);
      const detailData: TMDBMovieDetails | TMDBTVDetails =
        await detailResponse.json();

      const data: TMDBFetchResult = {
        success: true,
        data: {
          tmdbId: detailData.id || 0,
          originalTitle:
            mediaType === 'movie'
              ? (detailData as TMDBMovieDetails).title || 'Unknown Title'
              : (detailData as TMDBTVDetails).name || 'Unknown Title',
          releaseDate:
            mediaType === 'movie'
              ? (detailData as TMDBMovieDetails).release_date || undefined
              : (detailData as TMDBTVDetails).first_air_date || undefined,
          voteAverage: detailData.vote_average || 0,
          voteCount: detailData.vote_count || 0,
          status: detailData.status || 'Unknown',
          imdbId: (detailData as TMDBMovieDetails).imdb_id || undefined,
          mediaType: mediaType as TMDBMediaType,
        },
      };

      this.imdbCache.set(key, data);
      return data;
    } catch (e) {
      const result: TMDBFetchResult = {
        success: false,
        error: (e as Error).message,
      };
      this.imdbCache.set(
        `imdb_data_${torrentName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
        result,
      );
      return result;
    }
  }

  /**
   * Clear IMDb cache
   */
  clearCache() {
    this.imdbCache.clear();
  }

  /**
   * Get cache statistics
   */
  getCacheStats() {
    return {
      size: this.imdbCache.size,
      keys: Array.from(this.imdbCache.keys()),
    };
  }
}
