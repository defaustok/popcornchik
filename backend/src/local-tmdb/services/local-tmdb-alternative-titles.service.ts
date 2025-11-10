import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbAlternativeTitlesService {
  constructor(private prisma: PrismaService) {}

  async getMovieAlternativeTitles(movieId: number, country?: string) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        alternativeTitles: {
          where: country ? { iso3166: country } : {},
        },
      },
    });

    if (!video) {
      return null;
    }

    return {
      id: video.id,
      results: video.alternativeTitles?.map((title: any) => ({
        iso_3166_1: title.iso3166,
        title: title.title,
        type: title.type,
      })) || [],
    };
  }

  async getTvAlternativeTitles(tvId: number, country?: string) {
    // For now, TV shows use the same structure as movies
    return this.getMovieAlternativeTitles(tvId, country);
  }
}