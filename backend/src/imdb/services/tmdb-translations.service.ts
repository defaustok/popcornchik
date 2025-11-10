import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import {
  MovieDb,
  MovieTranslationsResponse,
  TvTranslationsResponse,
} from 'moviedb-promise';

@Injectable()
export class TMDBTranslationsService {
  private readonly logger = new Logger(TMDBTranslationsService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch translations
   */
  async fetchTranslations(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<MovieTranslationsResponse | TvTranslationsResponse> {
    try {
      let data;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieTranslations(tmdbId);
      } else {
        data = await this.tmdbClient.tvTranslations(tmdbId);
      }

      this.logger.debug(`Fetched ${mediaType} translations for ID: ${tmdbId}`);

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch translations for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }
}
