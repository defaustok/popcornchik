import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbChangesService {
  constructor(private prisma: PrismaService) {}

  async getMovieChanges(movieId: number, startDate?: string, endDate?: string) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
    });

    if (!video) {
      return null;
    }

    // For now, return empty changes as we don't have change tracking
    return {
      changes: [],
    };
  }

  async getTvChanges(tvId: number, startDate?: string, endDate?: string) {
    // For now, TV shows use the same structure as movies
    return this.getMovieChanges(tvId, startDate, endDate);
  }
}