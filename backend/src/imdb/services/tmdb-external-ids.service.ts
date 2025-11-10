import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import {
  MovieDb,
  MovieExternalIdsResponse,
  TvExternalIdsResponse,
} from 'moviedb-promise';

@Injectable()
export class TMDBExternalIdsService {
  private readonly logger = new Logger(TMDBExternalIdsService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch external IDs
   */
  async fetchExternalIds(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<MovieExternalIdsResponse | TvExternalIdsResponse> {
    try {
      let data;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieExternalIds(tmdbId);
      } else {
        data = await this.tmdbClient.tvExternalIds(tmdbId);
      }

      this.logger.debug(`Fetched ${mediaType} external IDs for ID: ${tmdbId}`);

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch external IDs for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }
}
