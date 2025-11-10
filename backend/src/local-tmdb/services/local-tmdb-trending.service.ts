import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { normalizeLanguageCode, isUkrainianLanguageCode } from '../../common/utils/language.utils';

@Injectable()
export class LocalTmdbTrendingService {
  constructor(private prisma: PrismaService) {}

  private formatVideoForList(video: any, language?: string) {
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
    const collectionTranslation = video.collection?.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
    });

    // Find the appropriate translation based on language
    const translation = video.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
    })?.translation;

    return {
      adult: video.adult,
      backdrop_path: translation?.backdropPath || collectionTranslation?.backdropPath || video.collection?.backdropPath || video.backdropPath || null,
      genre_ids: video.genres?.map((vg: any) => vg.genre.id) || [],
      id: video.id,
      original_language: video.originalLanguage,
      original_title: video.originalTitle,
      overview: translation?.overview || video.overview,
      popularity: video.popularity,
      poster_path: translation?.posterPath || collectionTranslation?.posterPath || video.collection?.posterPath || video.posterPath || null,
      release_date: video.releaseDate,
      title: translation?.title || video.originalTitle,
      video: video.video,
      vote_average: video.voteAverage,
      vote_count: video.voteCount,
      media_type: 'movie',
    };
  }

  async getTrendingMovies(timeWindow: string, page: number = 1, language?: string) {
    const limit = 20;
    const offset = (page - 1) * limit;

    // Determine the date range based on time window
    let startDate: Date;
    const now = new Date();
    
    if (timeWindow === 'day') {
      startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000); // 1 day ago
    } else if (timeWindow === 'week') {
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000); // 1 week ago
    } else {
      // Default to day if invalid time window
      startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    }

    // Get total count for pagination
    const totalCount = await this.prisma.video.count({
      where: {
        mediaType: 'movie', 
        createdAt: {
          gte: startDate,
        },
      },
    });

    // Get trending movies ordered by popularity and filtered by date
    const videos = await this.prisma.video.findMany({
      where: {
        mediaType: 'movie',
        createdAt: {
          gte: startDate,
        },
      },
      orderBy: {
        popularity: 'desc',
      },
      skip: offset,
      take: limit,
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        collection: {
          include: {
            translations: true,
          },
        },
        translations: {
          include: {
            translation: true,
          },
        },
      },
    });

    const totalPages = Math.ceil(totalCount / limit);

    return {
      page,
      results: videos.map(video => this.formatVideoForList(video, language)),
      total_pages: totalPages,
      total_results: totalCount,
    };
  }
}