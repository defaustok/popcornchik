import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { getTmdbClient } from '../tmdb-client';
import { normalizeLanguageCode, normalizeIso6391, normalizeIso31661 } from '../../common/utils/language.utils';

@Injectable()
export class TMDBListsService {
  private readonly logger = new Logger(TMDBListsService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Fetch and store movie lists for a given video
   */
  async storeMovieLists(tmdbId: number, mediaType: 'movie' | 'tv', language?: string): Promise<void> {
    try {
      const tmdb = getTmdbClient();
      
      // Get video ID first
      const video = await this.prisma.video.findFirst({
        where: { tmdbId },
      });

      if (!video) {
        this.logger.warn(`Video not found for TMDB ID ${tmdbId}`);
        return;
      }

      // Fetch movie lists with language parameter
      const movieLists = await tmdb.movieLists({ id: tmdbId, language: language || 'en-US' });
      
      if (!movieLists || !movieLists.results || movieLists.results.length === 0) {
        this.logger.log(`No lists found for movie TMDB ID ${tmdbId}`);
        return;
      }

      this.logger.log(`Found ${movieLists.results.length} lists for movie TMDB ID ${tmdbId}${language ? ` in ${language}` : ''}`);

      // Process each list
      for (const list of movieLists.results) {
        await this.processList(list, video.id, language);
      }

      this.logger.log(`Successfully stored ${movieLists.results.length} lists for movie TMDB ID ${tmdbId}${language ? ` in ${language}` : ''}`);
    } catch (error) {
      this.logger.error(`Failed to store movie lists for TMDB ID ${tmdbId}`, error);
      throw error;
    }
  }

  /**
   * Fetch and store TV lists for a given video
   */
  async storeTvLists(tmdbId: number, mediaType: 'movie' | 'tv', language?: string): Promise<void> {
    try {
      const tmdb = getTmdbClient();
      
      // Get video ID first
      const video = await this.prisma.video.findFirst({
        where: { tmdbId },
      });

      if (!video) {
        this.logger.warn(`Video not found for TMDB ID ${tmdbId}`);
        return;
      }

      // Note: TMDB API doesn't have a dedicated tvLists endpoint like movies do
      // TV shows typically don't have the same lists functionality as movies
      this.logger.log(`TV shows don't support lists in the same way as movies. Skipping lists for TV TMDB ID ${tmdbId}`);
      return;
    } catch (error) {
      this.logger.error(`Failed to store TV lists for TMDB ID ${tmdbId}`, error);
      throw error;
    }
  }

  /**
   * Process a single list and link it to a video
   */
  private async processList(listData: any, videoId: number, language?: string): Promise<void> {
    try {
      // Create or update the base list (language-agnostic metadata)
      const list = await this.prisma.list.upsert({
        where: { tmdbId: listData.id },
        update: {
          // Only update language-agnostic fields
          listType: listData.list_type,
          itemCount: listData.item_count,
          favoriteCount: listData.favorite_count,
          posterPath: listData.poster_path,
          iso6391: listData.iso_639_1,
        },
        create: {
          tmdbId: listData.id,
          name: listData.name, // Store initial name as fallback
          description: listData.description, // Store initial description as fallback
          listType: listData.list_type,
          itemCount: listData.item_count,
          favoriteCount: listData.favorite_count,
          posterPath: listData.poster_path,
          iso6391: listData.iso_639_1,
        },
      });

      // Store language-specific translation if language is provided
      if (language) {
        const [iso6391, iso31661] = language.split('-');
        const normalizedIso6391 = normalizeIso6391(iso6391);
        const normalizedIso31661 = normalizeIso31661(iso31661);

        await this.prisma.listTranslation.upsert({
          where: {
            listId_iso6391_iso31661: {
              listId: list.id,
              iso6391: normalizedIso6391,
              iso31661: normalizedIso31661,
            },
          },
          update: {
            name: listData.name,
            description: listData.description,
          },
          create: {
            listId: list.id,
            iso6391: normalizedIso6391,
            iso31661: normalizedIso31661,
            name: listData.name,
            englishName: listData.name, // Use the same name as English name for now
            description: listData.description,
          },
        });
      }

      // Create the video-list relationship (only once per list-video combination)
      await this.prisma.videoList.upsert({
        where: {
          videoId_listId: {
            videoId,
            listId: list.id,
          },
        },
        update: {}, // No fields to update
        create: {
          videoId,
          listId: list.id,
        },
      });

      this.logger.debug(`Processed list ${listData.name} (TMDB ID: ${listData.id}) for video ${videoId}${language ? ` in ${language}` : ''}`);
    } catch (error) {
      this.logger.error(`Failed to process list ${listData.name} (TMDB ID: ${listData.id})`, error);
      throw error;
    }
  }

  /**
   * Store list translations for a specific list
   */
  async storeListTranslations(listTmdbId: number, translationsData: any[]): Promise<void> {
    try {
      // Get the list ID
      const list = await this.prisma.list.findFirst({
        where: { tmdbId: listTmdbId },
      });

      if (!list) {
        this.logger.warn(`List not found for TMDB ID ${listTmdbId}`);
        return;
      }

      for (const translation of translationsData) {
        const normalizedIso6391 = normalizeIso6391(translation.iso_639_1 || 'en');
        const normalizedIso31661 = normalizeIso31661(translation.iso_3166_1 || 'US');

        await this.prisma.listTranslation.upsert({
          where: {
            listId_iso6391_iso31661: {
              listId: list.id,
              iso6391: normalizedIso6391,
              iso31661: normalizedIso31661,
            },
          },
          update: {
            name: translation.data?.name,
            englishName: translation.english_name,
            description: translation.data?.description,
          },
          create: {
            listId: list.id,
            iso6391: normalizedIso6391,
            iso31661: normalizedIso31661,
            name: translation.data?.name,
            englishName: translation.english_name,
            description: translation.data?.description,
          },
        });
      }

      this.logger.log(`Stored ${translationsData.length} translations for list TMDB ID ${listTmdbId}`);
    } catch (error) {
      this.logger.error(`Failed to store list translations for TMDB ID ${listTmdbId}`, error);
      throw error;
    }
  }

  /**
   * Get all lists for a video
   */
  async getVideoLists(videoId: number): Promise<any[]> {
    try {
      const videoLists = await this.prisma.videoList.findMany({
        where: { videoId },
        include: {
          list: {
            include: {
              translations: true,
            },
          },
        },
      });

      return videoLists.map(vl => ({
        ...vl.list,
        translations: vl.list.translations,
      }));
    } catch (error) {
      this.logger.error(`Failed to get lists for video ID ${videoId}`, error);
      throw error;
    }
  }
}