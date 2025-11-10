import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import { MovieDb } from 'moviedb-promise';

@Injectable()
export class TMDBTopRatedService {
  private readonly logger = new Logger(TMDBTopRatedService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch top-rated movies from TMDB
   */
  async getTopRatedMovies(page: number = 1, language?: string) {
    try {
      const response = await this.tmdbClient.movieTopRated({
        page,
        language: language || 'en-US',
      });

      this.logger.debug(`Fetched top-rated movies page ${page}`);
      return response;
    } catch (error) {
      this.logger.error(`Failed to fetch top-rated movies:`, error);
      throw new Error('Failed to fetch top-rated movies');
    }
  }

  /**
   * Fetch top-rated TV shows from TMDB
   */
  async getTopRatedTvShows(page: number = 1, language?: string) {
    try {
      const response = await this.tmdbClient.tvTopRated({
        page,
        language: language || 'en-US',
      });

      this.logger.debug(`Fetched top-rated TV shows page ${page}`);
      return response;
    } catch (error) {
      this.logger.error(`Failed to fetch top-rated TV shows:`, error);
      throw new Error('Failed to fetch top-rated TV shows');
    }
  }
}