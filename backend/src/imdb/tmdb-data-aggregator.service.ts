import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../db/prisma.service';
import { TMDBDetailsService } from './services/tmdb-details.service';
import { TMDBCreditsService } from './services/tmdb-credits.service';
import { TMDBImagesService } from './services/tmdb-images.service';
import { TMDBKeywordsService } from './services/tmdb-keywords.service';
import { TMDBVideosService } from './services/tmdb-videos.service';
import { TMDBTranslationsService } from './services/tmdb-translations.service';
import { TMDBReviewsService } from './services/tmdb-reviews.service';
import { TMDBRecommendationsService } from './services/tmdb-recommendations.service';
import { TMDBAlternativeTitlesService } from './services/tmdb-alternative-titles.service';
import { TMDBExternalIdsService } from './services/tmdb-external-ids.service';
import { TMDBWatchProvidersService } from './services/tmdb-watch-providers.service';
import { TMDBCollectionsService } from './services/tmdb-collections.service';
import { TMDBStorageService } from './services/tmdb-storage.service';
import { getTmdbClient } from './tmdb-client';
import {
  TMDBCompleteData,
  TMDBMultiLanguageData,
  TMDBMovieDetails,
  TMDBTVDetails,
} from './types/tmdb.types';

@Injectable()
export class TMDBDataAggregatorService {
  private readonly logger = new Logger(TMDBDataAggregatorService.name);
  private readonly languages: string[] = ['ru-RU', 'uk-UK', 'en-US'];

  constructor(
    private readonly detailsService: TMDBDetailsService,
    private readonly creditsService: TMDBCreditsService,
    private readonly imagesService: TMDBImagesService,
    private readonly keywordsService: TMDBKeywordsService,
    private readonly videosService: TMDBVideosService,
    private readonly translationsService: TMDBTranslationsService,
    private readonly reviewsService: TMDBReviewsService,
    private readonly recommendationsService: TMDBRecommendationsService,
    private readonly alternativeTitlesService: TMDBAlternativeTitlesService,
    private readonly externalIdsService: TMDBExternalIdsService,
    private readonly watchProvidersService: TMDBWatchProvidersService,
    private readonly collectionsService: TMDBCollectionsService,
    private readonly storageService: TMDBStorageService,
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Fetch complete TMDB data for a movie or TV show in all languages
   */
  async fetchCompleteData(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<TMDBCompleteData> {
    this.logger.log(
      `Fetching complete TMDB data for ${mediaType} ID: ${tmdbId}`,
    );

    try {
      // Fetch videos for each language to get localized video metadata
      const videosPromises = this.languages.map(async (language) => {
        try {
          const langCode = language.split('-')[0]; // Convert 'ru-RU' to 'ru'
          const videos = await this.videosService.fetchVideos(tmdbId, mediaType, langCode);
          return { language, videos };
        } catch (error) {
          this.logger.error(
            `Failed to fetch videos for ${mediaType} ID: ${tmdbId} in language ${language}:`,
            error,
          );
          // Use English as fallback if available
          if (language !== 'en-US') {
            try {
              const englishVideos = await this.videosService.fetchVideos(tmdbId, mediaType, 'en');
              return { language, videos: englishVideos };
            } catch (englishError) {
              this.logger.error('Failed to fetch English videos as fallback:', englishError);
              return { language, videos: { results: [] } };
            }
          }
          return { language, videos: { results: [] } };
        }
      });

      const videosByLanguage = await Promise.all(videosPromises);
      
      // Combine all videos from different languages, prioritizing the requested language
      const allVideos = new Map();
      videosByLanguage.forEach(({ language, videos }) => {
        if (videos.results) {
          videos.results.forEach(video => {
            // Use video key as unique identifier
            if (!allVideos.has(video.key) || language === 'en-US') {
              allVideos.set(video.key, video);
            }
          });
        }
      });

      const combinedVideos = {
        results: Array.from(allVideos.values()),
        id: tmdbId
      };

      // Fetch all other data in parallel for better performance
      const [
        details,
        credits,
        alternativeTitles,
        externalIds,
        images,
        keywords,
        recommendations,
        reviews,
        similar,
        translations,
        watchProviders,
      ] = await Promise.all([
        this.detailsService.fetchMultiLanguageDetails(tmdbId, mediaType),
        this.creditsService.fetchMultiLanguageCredits(tmdbId, mediaType),
        this.alternativeTitlesService.fetchAlternativeTitles(tmdbId, mediaType),
        this.externalIdsService.fetchExternalIds(tmdbId, mediaType),
        this.imagesService.fetchImages(tmdbId, mediaType),
        this.keywordsService.fetchKeywords(tmdbId, mediaType),
        this.recommendationsService.fetchRecommendations(tmdbId, mediaType),
        this.reviewsService.fetchReviews(tmdbId, mediaType),
        this.recommendationsService.fetchSimilar(tmdbId, mediaType),
        this.translationsService.fetchTranslations(tmdbId, mediaType),
        this.watchProvidersService.fetchWatchProviders(tmdbId, mediaType),
      ]);

      // Create complete data structure based on media type
      let completeData: TMDBCompleteData;

      if (mediaType === 'movie') {
        completeData = {
          details: details as TMDBMultiLanguageData<TMDBMovieDetails>,
          credits,
          alternative_titles: alternativeTitles,
          external_ids: externalIds,
          images,
          keywords,
          recommendations,
          reviews,
          similar,
          translations,
          videos: combinedVideos,
          watch_providers: watchProviders,
        };
      } else {
        completeData = {
          details: details as TMDBMultiLanguageData<TMDBTVDetails>,
          credits,
          alternative_titles: alternativeTitles,
          external_ids: externalIds,
          images,
          keywords,
          recommendations,
          reviews,
          similar,
          translations,
          videos: combinedVideos,
          watch_providers: watchProviders,
        };
      }

      // Store the complete data in database
      await this.storageService.storeCompleteData(
        tmdbId,
        mediaType,
        completeData,
      );

      // Handle collection data if this is a movie that belongs to a collection
      if (mediaType === 'movie' && completeData.details) {
        await this.handleCollectionData(completeData.details);
      }

      this.logger.log(
        `Successfully fetched and stored complete TMDB data for ${mediaType} ID: ${tmdbId}`,
      );
      return completeData;
    } catch (error) {
      this.logger.error(
        `Failed to fetch complete data for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }

  /**
   * Check if complete data exists for a given TMDB ID and media type
   */
  async checkCompleteData(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<boolean> {
    try {
      // Check if we have translations for this content in all languages
      const translations = await this.storageService.checkTranslationsExist(
        tmdbId,
        mediaType,
        this.languages,
      );

      // Also check if we have basic details in the database
      const hasBasicData = await this.storageService.checkBasicDataExists(
        tmdbId,
        mediaType,
      );

      return translations && hasBasicData;
    } catch (error) {
      this.logger.error(
        `Failed to check complete data for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      return false;
    }
  }

  /**
   * Get stored data for a specific language
   */
  async getLanguageData(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
    language: string,
  ) {
    return this.storageService.getLanguageData(tmdbId, mediaType, language);
  }

  /**
   * Get all stored data for a TMDB ID
   */
  async getStoredData(tmdbId: number, mediaType: 'movie' | 'tv') {
    return this.storageService.getStoredData(tmdbId, mediaType);
  }

  /**
   * Fetch and store complete collection data if the movie belongs to a collection
   */
  async fetchAndStoreCollectionData(
    collectionId: number,
    language: string = 'en',
  ): Promise<void> {
    try {
      this.logger.log(
        `Fetching complete collection data for collection ID: ${collectionId}`,
      );

      // Fetch multi-language collection data
      const collectionData = await this.collectionsService.fetchMultiLanguageCollectionData(
        collectionId,
        this.languages
      );

      // Store the complete collection data
      await this.prisma.$transaction(async (tx) => {
        // Ensure images have the expected structure
        const completeCollectionData = {
          ...collectionData,
          images: {
            posters: collectionData.images.posters || [],
            backdrops: collectionData.images.backdrops || []
          }
        };
        await this.storageService.storeCollection(tx, collectionId, completeCollectionData, language);
      });

      this.logger.log(
        `Successfully fetched and stored collection data for collection ID: ${collectionId}`,
      );
    } catch (error) {
      this.logger.error(
        `Failed to fetch collection data for collection ID: ${collectionId}`,
        error,
      );
      throw error;
    }
  }

  /**
   * Check if movie belongs to collection and fetch collection data
   */
  async handleCollectionData(
    details: TMDBMultiLanguageData<TMDBMovieDetails | TMDBTVDetails>,
  ): Promise<void> {
    try {
      // Track processed collection IDs to avoid duplicates
      const processedCollectionIds = new Set<number>();
      
      // Check all language versions for collection data
      const languages = Object.keys(details);
      for (const language of languages) {
        const detail = details[language];
        if (detail && 'belongs_to_collection' in detail && detail.belongs_to_collection) {
          const collection = detail.belongs_to_collection as { id: number; name: string };
          
          // Skip if we've already processed this collection ID
          if (processedCollectionIds.has(collection.id)) {
            continue;
          }
          
          this.logger.log(
            `Found collection data for collection ID: ${collection.id} (language: ${language})`,
          );
          
          // Mark this collection as processed
          processedCollectionIds.add(collection.id);
          
          // Fetch and store complete collection data
          await this.fetchAndStoreCollectionData(collection.id, language);
        }
      }
      
      if (processedCollectionIds.size > 0) {
        this.logger.log(
          `Processed ${processedCollectionIds.size} unique collection(s) for this video`,
        );
      }
    } catch (error) {
      this.logger.error('Failed to handle collection data', error);
      // Don't throw error here, as collection data is optional
    }
  }
}
