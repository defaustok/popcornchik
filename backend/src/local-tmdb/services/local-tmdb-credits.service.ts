import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';

@Injectable()
export class LocalTmdbCreditsService extends LocalTmdbBaseService {
  constructor(prisma: PrismaService) {
    super(prisma);
  }

  async getMovieCredits(movieId: number, language?: string) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        cast: {
          include: {
            person: {
              include: {
                translations: true,
              },
            },
          },
          orderBy: {
            order: 'asc',
          },
        },
        crew: {
          include: {
            person: {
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

    return {
      id: video.id,
      cast: video.cast?.map((cast: any) => this.formatPersonForResponse(cast, language)) || [],
      crew: video.crew?.map((crew: any) => this.formatCrewForResponse(crew, language)) || [],
    };
  }

  async getTvCredits(tvId: number, language?: string) {
    // For now, TV shows use the same structure as movies
    return this.getMovieCredits(tvId, language);
  }
}