import { Injectable, Logger } from '@nestjs/common';
import { getTmdbClient } from '../tmdb-client';
import { CreditsResponse, MovieDb } from 'moviedb-promise';

@Injectable()
export class TMDBCreditsService {
  private readonly logger = new Logger(TMDBCreditsService.name);
  private readonly tmdbClient: MovieDb;
  private readonly languages: string[] = ['ru-RU', 'uk-UK', 'en-US'];

  constructor() {
    this.tmdbClient = getTmdbClient();
  }

  /**
   * Fetch credits in all languages - Creates separate entities for each language
   */
  async fetchMultiLanguageCredits(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
  ): Promise<Record<string, CreditsResponse>> {
    const credits: Record<string, CreditsResponse> = {} as any;

    // Fetch credits for each language
    const fetchPromises = this.languages.map(async (language) => {
      try {
        const langCode = language.split('-')[0]; // Convert 'ru-RU' to 'ru'
        let data;

        if (mediaType === 'movie') {
          data = await this.tmdbClient.movieCredits({
            id: tmdbId,
            language: langCode,
          });
        } else {
          data = await this.tmdbClient.tvCredits({
            id: tmdbId,
            language: langCode,
          });
        }

        credits[language] = data;
        this.logger.debug(
          `Fetched ${mediaType} credits for language ${language}`,
        );
      } catch (error) {
        this.logger.error(
          `Failed to fetch ${mediaType} credits for language ${language}:`,
          error,
        );
        // Use English as fallback if available
        if (language !== 'en-US' && credits['en-US']) {
          credits[language] = credits['en-US'];
        }
      }
    });

    await Promise.all(fetchPromises);
    return credits;
  }

  /**
   * Fetch credits (cast and crew) - Single language version (fallback)
   */
  async fetchCredits(
    tmdbId: number,
    mediaType: 'movie' | 'tv',
    language: string = 'en-US',
  ): Promise<CreditsResponse> {
    try {
      const langCode = language.split('-')[0]; // Convert 'ru-RU' to 'ru'
      let data: CreditsResponse;

      if (mediaType === 'movie') {
        data = await this.tmdbClient.movieCredits({
          id: tmdbId,
          language: langCode,
        });
      } else {
        data = await this.tmdbClient.tvCredits({
          id: tmdbId,
          language: langCode,
        });
      }

      this.logger.debug(
        `Fetched ${mediaType} credits for language ${language}`,
      );

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch ${mediaType} credits for language ${language}:`,
        error,
      );
      throw error;
    }
  }
}
