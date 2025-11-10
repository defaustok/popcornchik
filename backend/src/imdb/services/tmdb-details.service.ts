import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import { MovieDb, MovieResponse, ShowResponse } from 'moviedb-promise';

@Injectable()
export class TMDBDetailsService {
  private readonly logger = new Logger(TMDBDetailsService.name);
  private readonly tmdbClient: MovieDb;
  private readonly languages: string[] = ['ru-RU', 'uk-UK', 'en-US'];

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch details in all languages
   */
  async fetchMultiLanguageDetails(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<Record<string, MovieResponse | ShowResponse>> {
    const details: Record<string, MovieResponse | ShowResponse> = {} as any;

    // Fetch details for each language
    const fetchPromises = this.languages.map(async (language) => {
      try {
        const langCode = language.split('-')[0]; // Convert 'ru-RU' to 'ru'
        let data;

        if (mediaType === 'movie') {
          data = await this.tmdbClient.movieInfo({
            id: tmdbId,
            language: langCode,
          });
        } else {
          data = await this.tmdbClient.tvInfo({
            id: tmdbId,
            language: langCode,
          });
        }

        details[language] = data;
        this.logger.debug(
          `Fetched ${mediaType} details for language ${language}`,
        );
      } catch (error) {
        this.logger.error(
          `Failed to fetch ${mediaType} details for language ${language}:`,
          error,
        );
        // Use English as fallback if available
        if (language !== 'en-US' && details['en-US']) {
          details[language] = details['en-US'];
        }
      }
    });

    await Promise.all(fetchPromises);
    return details;
  }

  /**
   * Fetch single language details
   */
  async fetchDetails(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
    language: string = 'en-US',
  ): Promise<MovieResponse | ShowResponse> {
    try {
      const langCode = language.split('-')[0]; // Convert 'ru-RU' to 'ru'
      let data;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieInfo({
          id: tmdbId,
          language: langCode,
        });
      } else {
        data = await this.tmdbClient.tvInfo({ id: tmdbId, language: langCode });
      }

      this.logger.debug(
        `Fetched ${mediaType} details for language ${language}`,
      );
      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch ${mediaType} details for language ${language}:`,
        error,
      );
      throw error;
    }
  }
}
