import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import {
  MovieDb,
  MovieRecommendationsResponse,
  SimilarMovieResponse,
  TvResultsResponse,
  TvSimilarShowsResponse,
} from 'moviedb-promise';
import { TMDBMediaType } from '../types/tmdb.types';

@Injectable()
export class TMDBRecommendationsService {
  private readonly logger = new Logger(TMDBRecommendationsService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch recommendations
   */
  async fetchRecommendations(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<MovieRecommendationsResponse | TvResultsResponse> {
    try {
      let data;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieRecommendations(tmdbId);
      } else {
        data = await this.tmdbClient.tvRecommendations(tmdbId);
      }

      this.logger.debug(
        `Fetched ${mediaType} recommendations for ID: ${tmdbId}`,
      );

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch recommendations for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }

  /**
   * Fetch similar content
   */
  async fetchSimilar(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<SimilarMovieResponse | TvSimilarShowsResponse> {
    try {
      let data;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieSimilar(tmdbId);
      } else {
        data = await this.tmdbClient.tvSimilar(tmdbId);
      }

      this.logger.debug(
        `Fetched ${mediaType} similar content for ID: ${tmdbId}`,
      );

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch similar content for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }
}
