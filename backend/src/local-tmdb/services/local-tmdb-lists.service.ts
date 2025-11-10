import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';

@Injectable()
export class LocalTmdbListsService extends LocalTmdbBaseService {
  constructor(prisma: PrismaService) {
    super(prisma);
  }

  private formatVideoForList(video: any, language?: string) {
    // Parse language parameter with Ukrainian fallback
    const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language || '');

    // Find collection translation if available
    const collectionTranslation = video.collection?.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
    });

    return {
      adult: video.adult,
      backdrop_path: collectionTranslation?.backdropPath || video.collection?.backdropPath || null,
      genre_ids: video.genres?.map((vg: any) => vg.genre.id) || [],
      id: video.id,
      original_language: video.originalLanguage,
      original_title: video.originalTitle,
      overview: video.translations?.[0]?.overview || video.overview,
      popularity: video.popularity,
      poster_path: collectionTranslation?.posterPath || video.collection?.posterPath || null,
      release_date: video.releaseDate,
      title: video.translations?.[0]?.title || video.originalTitle,
      video: video.video,
      vote_average: video.voteAverage,
      vote_count: video.voteCount,
    };
  }

  async getMovieLists(movieId: number, page: number = 1, language?: string) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        lists: {
          include: {
            list: {
              include: {
                translations: true,
              },
            },
          },
        },
      },
    });

    if (!video) {
      return null;
    }

    // Parse language parameter with Ukrainian fallback
    const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language || '');

    // Get all lists for this video
    const allLists = video.lists || [];
    
    // Filter and format lists based on language
    const formattedLists = allLists.map((videoList: any) => {
      const list = videoList.list;
      
      // Find the appropriate translation for the requested language
      const translation = list.translations?.find((t: any) => 
        t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661)
      );

      // If no exact match found, try to find any translation with the same language
      const fallbackTranslation = !translation ? list.translations?.find((t: any) => 
        t.iso6391 === iso6391
      ) : null;

      const finalTranslation = translation || fallbackTranslation;

      return {
        description: finalTranslation?.description || list.description,
        favorite_count: list.favoriteCount,
        id: list.tmdbId,
        item_count: list.itemCount,
        iso_639_1: list.iso6391,
        list_type: list.listType,
        name: finalTranslation?.name || list.name,
        poster_path: list.posterPath,
      };
    });

    // Implement pagination
    const totalResults = formattedLists.length;
    const totalPages = Math.ceil(totalResults / 20);
    const startIndex = (page - 1) * 20;
    const endIndex = startIndex + 20;
    const paginatedResults = formattedLists.slice(startIndex, endIndex);

    return {
      id: movieId,
      page,
      results: paginatedResults,
      total_pages: totalPages,
      total_results: totalResults,
    };
  }

  async getTvLists(tvId: number, page: number = 1, language?: string) {
    // For now, TV shows use the same structure as movies
    return this.getMovieLists(tvId, page, language);
  }
}