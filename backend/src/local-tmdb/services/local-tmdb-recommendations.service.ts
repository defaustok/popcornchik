import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { normalizeLanguageCode, isUkrainianLanguageCode } from '../../common/utils/language.utils';

@Injectable()
export class LocalTmdbRecommendationsService {
  constructor(private prisma: PrismaService) {}

  private formatVideoForRecommendation(video: any, language?: string, isTvShow: boolean = false) {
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

    // Find the appropriate translation based on language
    const translation = video.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
    })?.translation;

    // Find collection translation if available
    const collectionTranslation = video.collection?.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
    })?.translation;

    const baseFields = {
      adult: video.adult,
      backdrop_path: collectionTranslation?.backdropPath || video.collection?.backdropPath || null,
      genre_ids: video.genres?.map((vg: any) => vg.genre.id) || [],
      id: video.id,
      original_language: video.originalLanguage,
      overview: translation?.overview || video.overview,
      popularity: video.popularity,
      poster_path: collectionTranslation?.posterPath || video.collection?.posterPath || null,
      vote_average: video.voteAverage,
      vote_count: video.voteCount,
    };

    if (isTvShow) {
      return {
        ...baseFields,
        origin_country: video.originCountry || [],
        original_name: video.originalTitle,
        first_air_date: video.releaseDate,
        name: translation?.title || video.originalTitle,
      };
    } else {
      return {
        ...baseFields,
        original_title: video.originalTitle,
        release_date: video.releaseDate,
        title: translation?.title || video.originalTitle,
        video: video.video,
      };
    }
  }

  async getMovieRecommendations(movieId: number, page: number = 1, language?: string) {
    // Get the current movie to understand its genres
    const currentMovie = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        genres: true,
      },
    });

    if (!currentMovie) {
      return null;
    }

    const genreIds = currentMovie.genres?.map((g: any) => g.genreId) || [];

    // Find movies with similar genres, excluding the current movie
    const similarMovies = await this.prisma.video.findMany({
      where: {
        id: { not: movieId },
        genres: {
          some: {
            genreId: { in: genreIds },
          },
        },
      },
      include: {
        collection: {
          include: {
            translations: true,
          },
        },
        genres: {
          include: {
            genre: {
              include: {
                translations: true,
              },
            },
          },
        },
        translations: {
          include: {
            translation: true,
          },
        },
      },
      take: 20,
      skip: (page - 1) * 20,
      orderBy: {
        popularity: 'desc',
      },
    });

    const totalResults = await this.prisma.video.count({
      where: {
        id: { not: movieId },
        genres: {
          some: {
            genreId: { in: genreIds },
          },
        },
      },
    });

    return {
      page,
      results: similarMovies.map((movie: any) => this.formatVideoForRecommendation(movie, language, false)),
      total_pages: Math.ceil(totalResults / 20),
      total_results: totalResults,
    };
  }

  async getTvRecommendations(tvId: number, page: number = 1, language?: string) {
    // Get the current TV show to understand its genres
    const currentTvShow = await this.prisma.video.findUnique({
      where: { id: tvId },
      include: {
        genres: true,
      },
    });

    if (!currentTvShow) {
      return null;
    }

    const genreIds = currentTvShow.genres?.map((g: any) => g.genreId) || [];

    // Find TV shows with similar genres, excluding the current TV show
    const similarTvShows = await this.prisma.video.findMany({
      where: {
        id: { not: tvId },
        genres: {
          some: {
            genreId: { in: genreIds },
          },
        },
      },
      include: {
        collection: {
          include: {
            translations: true,
          },
        },
        genres: {
          include: {
            genre: {
              include: {
                translations: true,
              },
            },
          },
        },
        translations: {
          include: {
            translation: true,
          },
        },
      },
      take: 20,
      skip: (page - 1) * 20,
      orderBy: {
        popularity: 'desc',
      },
    });

    const totalResults = await this.prisma.video.count({
      where: {
        id: { not: tvId },
        genres: {
          some: {
            genreId: { in: genreIds },
          },
        },
      },
    });

    return {
      page,
      results: similarTvShows.map((tvShow: any) => this.formatVideoForRecommendation(tvShow, language, true)),
      total_pages: Math.ceil(totalResults / 20),
      total_results: totalResults,
    };
  }
}