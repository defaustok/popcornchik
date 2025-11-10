import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbKeywordsService {
  constructor(private prisma: PrismaService) {}

  async getMovieKeywords(movieId: number) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        keywords: {
          include: {
            keyword: true,
          },
        },
      },
    });

    if (!video) {
      return null;
    }

    return {
      id: video.id,
      keywords: video.keywords?.map((keyword: any) => ({
        id: keyword.keyword.id,
        name: keyword.keyword.name,
      })) || [],
    };
  }

  async getTvKeywords(tvId: number) {
    // For now, TV shows use the same structure as movies
    return this.getMovieKeywords(tvId);
  }
}