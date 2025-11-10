import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbExternalIdsService {
  constructor(private prisma: PrismaService) {}

  async getMovieExternalIds(movieId: number) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        companies: {
          include: {
            company: true,
          },
        },
      },
    });

    if (!video) {
      return null;
    }

    // Get IMDB IDs from companies that have them
    const imdbIds = video.companies
      ?.filter((company: any) => company.company.imdbId)
      .map((company: any) => company.company.imdbId) || [];

    return {
      id: video.id,
      imdb_id: video.imdbId,
      facebook_id: null,
      instagram_id: null,
      twitter_id: null,
      wikidata_id: null,
    };
  }

  async getTvExternalIds(tvId: number) {
    // For now, TV shows use the same structure as movies
    return this.getMovieExternalIds(tvId);
  }
}