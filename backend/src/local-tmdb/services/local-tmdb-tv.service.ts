import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { normalizeLanguageCode, isUkrainianLanguageCode } from '../../common/utils/language.utils';

@Injectable()
export class LocalTmdbTvService {
  constructor(private prisma: PrismaService) {}

  private formatTvShowForList(tv: any, language?: string) {
    // Parse language parameter with Ukrainian fallback
    let iso6391: string | undefined;
    let iso31661: string | undefined;
    if (language) {
      const normalizedLanguage = normalizeLanguageCode(language);
      if (isUkrainianLanguageCode(normalizedLanguage)) {
        iso6391 = 'uk';
        iso31661 = 'UK';
      } else {
        const [lang, region] = normalizedLanguage.split('-');
        iso6391 = lang;
        iso31661 = region;
      }
    }

    // Find collection translation if available
    const collectionTranslation = tv.collection?.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
    });

    // Find the appropriate translation based on language
    const translation = tv.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
    })?.translation;

    return {
      adult: tv.adult,
      backdrop_path: translation?.backdropPath || collectionTranslation?.backdropPath || tv.collection?.backdropPath || tv.backdropPath || null,
      genre_ids: tv.genres?.map((vg: any) => vg.genre.id) || [],
      id: tv.id,
      original_language: tv.originalLanguage,
      original_name: tv.originalTitle,
      overview: translation?.overview || tv.overview,
      popularity: tv.popularity,
      poster_path: translation?.posterPath || collectionTranslation?.posterPath || tv.collection?.posterPath || tv.posterPath || null,
      first_air_date: tv.releaseDate,
      name: translation?.title || tv.originalTitle,
      video: tv.video,
      vote_average: tv.voteAverage,
      vote_count: tv.voteCount,
      media_type: 'tv',
    };
  }

  async getPopularTvShows(page: number = 1, language?: string, region?: string) {
    const limit = 20;
    const offset = (page - 1) * limit;

    const totalCount = await this.prisma.video.count({
      where: { mediaType: 'tv' },
    });

    const shows = await this.prisma.video.findMany({
      where: { mediaType: 'tv' },
      orderBy: { popularity: 'desc' },
      skip: offset,
      take: limit,
      include: {
        genres: { include: { genre: true } },
        collection: { include: { translations: true } },
        translations: { include: { translation: true } },
      },
    });

    const totalPages = Math.ceil(totalCount / limit);

    return {
      page,
      results: shows.map(show => this.formatTvShowForList(show, language)),
      total_pages: totalPages,
      total_results: totalCount,
    };
  }

  async getTopRatedTvShows(page: number = 1, language?: string, region?: string) {
    const limit = 20;
    const offset = (page - 1) * limit;

    const totalCount = await this.prisma.video.count({
      where: { mediaType: 'tv' },
    });

    const shows = await this.prisma.video.findMany({
      where: { mediaType: 'tv' },
      orderBy: { voteAverage: 'desc' },
      skip: offset,
      take: limit,
      include: {
        genres: { include: { genre: true } },
        collection: { include: { translations: true } },
        translations: { include: { translation: true } },
      },
    });

    const totalPages = Math.ceil(totalCount / limit);

    return {
      page,
      results: shows.map(show => this.formatTvShowForList(show, language)),
      total_pages: totalPages,
      total_results: totalCount,
    };
  }

  async getTrendingTvShows(timeWindow: string = 'day', page: number = 1, language?: string) {
    const limit = 20;
    const offset = (page - 1) * limit;
    
    // Calculate time window based on parameter
    const timeWindowMs = timeWindow === 'day' ? 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000;
    const timeAgo = new Date(Date.now() - timeWindowMs);

    const totalCount = await this.prisma.video.count({
      where: { mediaType: 'tv', createdAt: { gte: timeAgo } },
    });

    const shows = await this.prisma.video.findMany({
      where: { mediaType: 'tv', createdAt: { gte: timeAgo } },
      orderBy: { popularity: 'desc' },
      skip: offset,
      take: limit,
      include: {
        genres: { include: { genre: true } },
        collection: { include: { translations: true } },
        translations: { include: { translation: true } },
      },
    });

    const totalPages = Math.ceil(totalCount / limit);

    return {
      page,
      results: shows.map(show => this.formatTvShowForList(show, language)),
      total_pages: totalPages,
      total_results: totalCount,
    };
  }
}