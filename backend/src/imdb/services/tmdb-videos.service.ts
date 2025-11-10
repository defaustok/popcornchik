import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import { MovieDb, VideosResponse } from 'moviedb-promise';

@Injectable()
export class TMDBVideosService {
  private readonly logger = new Logger(TMDBVideosService.name);
  private readonly tmdbClient: MovieDb;

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch videos (trailers, teasers, etc.)
   */
  async fetchVideos(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
    language?: string,
  ): Promise<VideosResponse> {
    try {
      let data;

      if (mediaType === 'movie') {
        const params = language ? { id: tmdbId, language } : { id: tmdbId };
        data = await this.tmdbClient.movieVideos(params);
      } else {
        const params = language ? { id: tmdbId, language } : { id: tmdbId };
        data = await this.tmdbClient.tvVideos(params);
      }

      this.logger.debug(
        `Fetched ${mediaType} videos for ID: ${tmdbId} in language: ${language}`,
      );

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch videos for ${mediaType} ID: ${tmdbId} in language: ${language}`,
        error,
      );
      throw error;
    }
  }
}
