import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import { MovieDb, CollectionInfoResponse, CollectionTranslationsResponse, CollectionImagesResponse } from 'moviedb-promise';

@Injectable()
export class TMDBCollectionsService {
  private readonly logger = new Logger(TMDBCollectionsService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch collection details
   */
  async fetchCollectionDetails(
    collectionId: number,
    language: string = 'en',
  ): Promise<CollectionInfoResponse> {
    try {
      const data = await this.tmdbClient.collectionInfo({
        id: collectionId,
        language,
      });

      this.logger.debug(
        `Fetched collection details for ID: ${collectionId} in language: ${language}`,
      );

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch collection details for ID: ${collectionId} in language: ${language}`,
        error,
      );
      throw error;
    }
  }

  /**
   * Fetch collection translations
   */
  async fetchCollectionTranslations(
    collectionId: number,
  ): Promise<{ translations: any[] }> {
    try {
      const data = await this.tmdbClient.collectionTranslations({
        id: collectionId,
      });

      this.logger.debug(
        `Fetched collection translations for ID: ${collectionId}`,
      );

      return { translations: data.translations || [] };
    } catch (error) {
      this.logger.error(
        `Failed to fetch collection translations for ID: ${collectionId}`,
        error,
      );
      throw error;
    }
  }

  /**
   * Fetch collection images
   */
  async fetchCollectionImages(
    collectionId: number,
  ): Promise<CollectionImagesResponse> {
    try {
      const data = await this.tmdbClient.collectionImages({
        id: collectionId,
      });

      this.logger.debug(
        `Fetched collection images for ID: ${collectionId}`,
      );

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch collection images for ID: ${collectionId}`,
        error,
      );
      throw error;
    }
  }

  /**
   * Fetch multi-language collection data
   */
  async fetchMultiLanguageCollectionData(
    collectionId: number,
    languages: string[] = ['en-US', 'ru-RU', 'uk-UK'],
  ): Promise<{
    details: Record<string, CollectionInfoResponse>;
    translations: { translations: any[] };
    images: CollectionImagesResponse;
  }> {
    try {
      this.logger.log(
        `Fetching multi-language collection data for ID: ${collectionId}`,
      );

      // Fetch images (language-agnostic)
      const imagesPromise = this.fetchCollectionImages(collectionId);

      // Fetch translations
      const translationsPromise = this.fetchCollectionTranslations(collectionId);

      // Fetch details for each language
      const detailsPromises = languages.map(async (language) => {
        try {
          const langCode = language.split('-')[0]; // Convert 'ru-RU' to 'ru'
          const details = await this.fetchCollectionDetails(collectionId, langCode);
          return { language, details };
        } catch (error) {
          this.logger.error(
            `Failed to fetch collection details for ID: ${collectionId} in language: ${language}`,
            error,
          );
          // Use English as fallback if available
          if (language !== 'en-US') {
            try {
              const englishDetails = await this.fetchCollectionDetails(collectionId, 'en');
              return { language, details: englishDetails };
            } catch (englishError) {
              this.logger.error('Failed to fetch English collection details as fallback:', englishError);
              return { language, details: null };
            }
          }
          return { language, details: null };
        }
      });

      const [images, translations, ...detailsResults] = await Promise.all([
        imagesPromise,
        translationsPromise,
        ...detailsPromises,
      ]);

      // Convert details results to object
      const details: Record<string, CollectionInfoResponse> = {};
      detailsResults.forEach((result) => {
        if (result.details) {
          details[result.language] = result.details;
        }
      });

      this.logger.log(
        `Successfully fetched multi-language collection data for ID: ${collectionId}`,
      );

      return {
        details,
        translations,
        images,
      };
    } catch (error) {
      this.logger.error(
        `Failed to fetch multi-language collection data for ID: ${collectionId}`,
        error,
      );
      throw error;
    }
  }
}