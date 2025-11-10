import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import {
  MovieDb,
  MovieImagesResponse,
  TvImagesResponse,
} from 'moviedb-promise';

@Injectable()
export class TMDBImagesService {
  private readonly logger = new Logger(TMDBImagesService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch images (posters, backdrops, logos)
   */
  async fetchImages(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<MovieImagesResponse | TvImagesResponse> {
    try {
      let data;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieImages({
          id: tmdbId,
          include_image_language: 'en,ru,uk,null',
        });
      } else {
        data = await this.tmdbClient.tvImages({
          id: tmdbId,
          language: 'en,ru,uk,null',
        });
      }

      this.logger.debug(`Fetched ${mediaType} images for ID: ${tmdbId}`);

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch images for ${mediaType} ID: ${tmdbId}`,
        error,
      );
      throw error;
    }
  }
}
