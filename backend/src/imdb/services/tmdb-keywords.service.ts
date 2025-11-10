import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import {
  MovieDb,
  MovieKeywordResponse,
  TvKeywordsResponse,
} from 'moviedb-promise';

@Injectable()
export class TMDBKeywordsService {
  private readonly logger = new Logger(TMDBKeywordsService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch keywords
   */
  async fetchKeywords(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<MovieKeywordResponse | TvKeywordsResponse> {
    try {
      let data;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieKeywords(tmdbId);
      } else {
        data = await this.tmdbClient.tvKeywords(tmdbId);
      }

      this.logger.debug(`Fetched ${mediaType} keywords for ID: ${tmdbId}`);

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch keywords for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }
}
