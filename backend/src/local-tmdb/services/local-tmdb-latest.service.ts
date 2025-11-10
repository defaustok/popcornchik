import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { normalizeLanguageCode, isUkrainianLanguageCode } from '../../common/utils/language.utils';

@Injectable()
export class LocalTmdbLatestService {
  constructor(private prisma: PrismaService) {}

  private formatVideoForLatest(video: any, language?: string) {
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
      return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
    });

    // Find collection translation if available
    const collectionTranslation = video.collection?.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
    });

    return {
      adult: video.adult,
      backdrop_path: video.collection?.backdropPath || null,
      belongs_to_collection: video.collection ? {
        id: video.collection.id,
        name: collectionTranslation?.name || video.collection.name,
        poster_path: collectionTranslation?.posterPath || video.collection.posterPath,
        backdrop_path: collectionTranslation?.backdropPath || video.collection.backdropPath,
      } : null,
      budget: video.budget || 0,
      genres: video.genres?.map((vg: any) => {
        // Find genre translation for the requested language
        let genreTranslation = vg.genre.translations?.find((t: any) => {
          if (!iso6391) return false;
          return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
        });
        
        // Special handling for Ukrainian variants
        if (!genreTranslation && iso6391 === 'uk' && iso31661 === 'UA') {
          genreTranslation = vg.genre.translations?.find((t: any) => {
            return t.iso6391 === 'uk' && t.iso31661 === 'GB';
          });
        }
        
        // Special handling for English variants - fallback to en-US if specific variant not found
        if (!genreTranslation && iso6391 === 'en') {
          genreTranslation = vg.genre.translations?.find((t: any) => {
            return t.iso6391 === 'en' && t.iso31661 === 'US';
          });
        }
        
        return {
          id: vg.genre.id,
          name: genreTranslation?.name || vg.genre.name,
        };
      }) || [],
      homepage: video.homepage,
      id: video.id,
      imdb_id: video.imdbId,
      original_language: video.originalLanguage,
      original_title: video.originalTitle,
      overview: translation?.overview || video.overview,
      popularity: video.popularity,
      poster_path: video.collection?.posterPath || null,
      production_companies: video.companies?.map((company: any) => ({
        id: company.company.id,
        logo_path: null, // Not available in current schema
        name: company.company.name,
        origin_country: null, // Not available in current schema
      })) || [],
      production_countries: video.countries?.map((country: any) => ({
        iso_3166_1: country.country.iso31661,
        name: country.country.name,
      })) || [],
      release_date: video.releaseDate,
      revenue: video.revenue || 0,
      runtime: video.runtime,
      spoken_languages: video.languages?.map((language: any) => ({
        english_name: language.language.englishName,
        iso_639_1: language.language.iso6391,
        name: language.language.name,
      })) || [],
      status: video.status,
      tagline: translation?.tagline || video.tagline,
      title: translation?.title || video.originalTitle,
      video: video.video,
      vote_average: video.voteAverage,
      vote_count: video.voteCount,
    };
  }

  async getLatestMovie(language?: string) {
    // Get the most recently added movie
    const latestMovie = await this.prisma.video.findFirst({
      where: {
        mediaType: 'movie',
      },
      orderBy: {
        createdAt: 'desc',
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
        companies: {
          include: {
            company: true,
          },
        },
        countries: {
          include: {
            country: true,
          },
        },
        languages: {
          include: {
            language: true,
          },
        },
        translations: {
          include: {
            translation: true,
          },
        },
      },
    });

    if (!latestMovie) {
      return null;
    }

    return this.formatVideoForLatest(latestMovie, language);
  }

  async getLatestTvShow(language?: string) {
    // Get the most recently added TV show
    const latestTvShow = await this.prisma.video.findFirst({
      where: {
        mediaType: 'tv',
      },
      orderBy: {
        createdAt: 'desc',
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
        companies: {
          include: {
            company: true,
          },
        },
        countries: {
          include: {
            country: true,
          },
        },
        languages: {
          include: {
            language: true,
          },
        },
        translations: {
          include: {
            translation: true,
          },
        },
      },
    });

    if (!latestTvShow) {
      return null;
    }

    return this.formatVideoForLatest(latestTvShow, language);
  }
}