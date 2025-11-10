import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import {
  MovieAlternativeTitlesResponse,
  MovieDb,
  ShowAlternativeTitlesResponse,
} from 'moviedb-promise';

@Injectable()
export class TMDBAlternativeTitlesService {
  private readonly logger = new Logger(TMDBAlternativeTitlesService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch alternative titles
   */
  async fetchAlternativeTitles(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<MovieAlternativeTitlesResponse | ShowAlternativeTitlesResponse> {
    try {
      let data: MovieAlternativeTitlesResponse | ShowAlternativeTitlesResponse;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieAlternativeTitles(tmdbId);
      } else {
        data = await this.tmdbClient.tvAlternativeTitles(tmdbId);
      }

      this.logger.debug(
        `Fetched ${mediaType} alternative titles for ID: ${tmdbId}`,
      );

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch alternative titles for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }
}
