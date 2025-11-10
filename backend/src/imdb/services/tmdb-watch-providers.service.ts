import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import { MovieDb, WatchProviderResponse } from 'moviedb-promise';

@Injectable()
export class TMDBWatchProvidersService {
  private readonly logger = new Logger(TMDBWatchProvidersService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch watch providers
   */
  async fetchWatchProviders(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<WatchProviderResponse> {
    try {
      let data;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieWatchProviders(tmdbId);
      } else {
        data = await this.tmdbClient.tvWatchProviders(tmdbId);
      }

      this.logger.debug(
        `Fetched ${mediaType} watch providers for ID: ${tmdbId}`,
      );

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch watch providers for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }
}
