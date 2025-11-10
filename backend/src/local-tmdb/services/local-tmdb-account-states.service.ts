import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbAccountStatesService {
  constructor(private prisma: PrismaService) {}

  async getMovieAccountStates(movieId: number, sessionId?: string) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
    });

    if (!video) {
      return null;
    }

    // For now, return default account states as we don't have user-specific data
    return {
      id: movieId,
      favorite: false,
      rated: {
        value: false,
      },
      watchlist: false,
    };
  }

  async getTvAccountStates(tvId: number, sessionId?: string) {
    // For now, TV shows use the same structure as movies
    return this.getMovieAccountStates(tvId, sessionId);
  }
}