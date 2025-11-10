import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import { MovieDb } from 'moviedb-promise';

@Injectable()
export class TMDBTrendingService {
  private readonly logger = new Logger(TMDBTrendingService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch trending movies from TMDB
   */
  async getTrendingMovies(timeWindow: 'day' | 'week' = 'week', page: number = 1, language?: string) {
    try {
      const response = await this.tmdbClient.trending({
        media_type: 'movie',
        time_window: timeWindow,
        language: language || 'en-US',
      });

      this.logger.debug(`Fetched trending movies (${timeWindow}) page ${page}`);
      return response;
    } catch (error) {
      this.logger.error(`Failed to fetch trending movies:`, error);
      throw new Error('Failed to fetch trending movies');
    }
  }

  /**
   * Fetch trending TV shows from TMDB
   */
  async getTrendingTvShows(timeWindow: 'day' | 'week' = 'week', page: number = 1, language?: string) {
    try {
      const response = await this.tmdbClient.trending({
        media_type: 'tv',
        time_window: timeWindow,
        language: language || 'en-US',
      });

      this.logger.debug(`Fetched trending TV shows (${timeWindow}) page ${page}`);
      return response;
    } catch (error) {
      this.logger.error(`Failed to fetch trending TV shows:`, error);
      throw new Error('Failed to fetch trending TV shows');
    }
  }
}