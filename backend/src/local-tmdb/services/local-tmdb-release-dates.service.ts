import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbReleaseDatesService {
  constructor(private prisma: PrismaService) {}

  async getMovieReleaseDates(movieId: number) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        releaseDates: true,
      },
    });

    if (!video) {
      return null;
    }

    return {
      id: video.id,
      results: video.releaseDates?.map((releaseDate: any) => ({
        iso_3166_1: releaseDate.country,
        release_dates: [
          {
            certification: '', // Not available in current schema
            iso_639_1: null, // Not available in current schema
            note: releaseDate.note,
            release_date: releaseDate.releaseDate,
            type: releaseDate.type,
          },
        ],
      })) || [],
    };
  }

  async getTvReleaseDates(tvId: number) {
    // For now, TV shows use the same structure as movies
    return this.getMovieReleaseDates(tvId);
  }
}