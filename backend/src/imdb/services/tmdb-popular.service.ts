import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import { MovieDb } from 'moviedb-promise';

@Injectable()
export class TMDBPopularService {
  private readonly logger = new Logger(TMDBPopularService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch popular movies from TMDB
   */
  async getPopularMovies(page: number = 1, language?: string) {
    try {
      const response = await this.tmdbClient.moviePopular({
        page,
        language: language || 'en-US',
      });

      this.logger.debug(`Fetched popular movies page ${page}`);
      return response;
    } catch (error) {
      this.logger.error(`Failed to fetch popular movies:`, error);
      throw new Error('Failed to fetch popular movies');
    }
  }

  /**
   * Fetch popular TV shows from TMDB
   */
  async getPopularTvShows(page: number = 1, language?: string) {
    try {
      const response = await this.tmdbClient.tvPopular({
        page,
        language: language || 'en-US',
      });

      this.logger.debug(`Fetched popular TV shows page ${page}`);
      return response;
    } catch (error) {
      this.logger.error(`Failed to fetch popular TV shows:`, error);
      throw new Error('Failed to fetch popular TV shows');
    }
  }
}