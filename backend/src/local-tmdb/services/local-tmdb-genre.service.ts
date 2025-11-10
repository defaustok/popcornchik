import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { normalizeLanguageCode, isUkrainianLanguageCode } from '../../common/utils/language.utils';

@Injectable()
export class LocalTmdbGenreService {
  constructor(private readonly prisma: PrismaService) {}

  async getMovieGenres(language: string = 'en-US') {
    // Parse language with Ukrainian fallback
    const normalizedLanguage = normalizeLanguageCode(language);
    let iso6391: string;
    let iso31661: string;
    
    if (isUkrainianLanguageCode(normalizedLanguage)) {
      iso6391 = 'uk';
      iso31661 = 'UK';
    } else {
      const [lang, region] = normalizedLanguage.split('-');
      iso6391 = lang;
      iso31661 = region || 'US';
    }

    const genres = await this.prisma.genre.findMany({
      include: {
        translations: {
          where: {
            iso6391,
            iso31661,
          },
          take: 1,
        },
      },
      orderBy: {
        id: 'asc',
      },
    });

    return {
      genres: genres.map(genre => ({
        id: genre.id,
        name: genre.translations[0]?.name || `Genre ${genre.id}`,
      })),
    };
  }

  async getTvGenres(language: string = 'en-US') {
    // Parse language with Ukrainian fallback
    const normalizedLanguage = normalizeLanguageCode(language);
    let iso6391: string;
    let iso31661: string;
    
    if (isUkrainianLanguageCode(normalizedLanguage)) {
      iso6391 = 'uk';
      iso31661 = 'UK';
    } else {
      const [lang, region] = normalizedLanguage.split('-');
      iso6391 = lang;
      iso31661 = region || 'US';
    }

    const genres = await this.prisma.genre.findMany({
      include: {
        translations: {
          where: {
            iso6391,
            iso31661,
          },
          take: 1,
        },
      },
      orderBy: {
        id: 'asc',
      },
    });

    return {
      genres: genres.map(genre => ({
        id: genre.id,
        name: genre.translations[0]?.name || `Genre ${genre.id}`,
      })),
    };
  }
}