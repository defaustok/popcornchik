import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import {
  MovieDb,
  MovieReviewsResponse,
  TvReviewsResponse,
} from 'moviedb-promise';

@Injectable()
export class TMDBReviewsService {
  private readonly logger = new Logger(TMDBReviewsService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch reviews
   */
  async fetchReviews(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<MovieReviewsResponse | TvReviewsResponse> {
    try {
      let data;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieReviews(tmdbId);
      } else {
        data = await this.tmdbClient.tvReviews(tmdbId);
      }

      this.logger.debug(`Fetched ${mediaType} reviews for ID: ${tmdbId}`);

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch reviews for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }
}
