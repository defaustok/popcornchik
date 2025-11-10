import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbTranslationsService {
  constructor(private prisma: PrismaService) {}

  async getMovieTranslations(movieId: number) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        translations: {
          include: {
            translation: true,
          },
        },
      },
    });

    if (!video) {
      return null;
    }

    return {
      id: video.id,
      translations: video.translations?.map((translation: any) => ({
        iso_3166_1: translation.translation.iso31661,
        iso_639_1: translation.translation.iso6391,
        name: translation.translation.name,
        english_name: translation.translation.englishName,
        data: {
          homepage: translation.translation.homepage,
          overview: translation.translation.overview,
          runtime: translation.translation.runtime,
          tagline: translation.translation.tagline,
          title: translation.translation.title,
        },
      })) || [],
    };
  }

  async getTvTranslations(tvId: number) {
    // For now, TV shows use the same structure as movies
    return this.getMovieTranslations(tvId);
  }
}