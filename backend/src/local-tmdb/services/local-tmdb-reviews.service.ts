import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';

@Injectable()
export class LocalTmdbReviewsService extends LocalTmdbBaseService {
  constructor(prisma: PrismaService) {
    super(prisma);
  }

  async getMovieReviews(
    movieId: number,
    language?: string,
    page: number = 1,
  ) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        reviews: {
          include: {
            review: true,
          },
          orderBy: {
            id: 'desc',
          },
        },
      },
    });

    if (!video) {
      return null;
    }

    const pageSize = 20;
    const totalResults = video.reviews?.length || 0;
    const totalPages = Math.ceil(totalResults / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    const paginatedReviews = video.reviews?.slice(startIndex, endIndex) || [];

    return {
      id: video.id,
      page,
      results: paginatedReviews.map((review: any) => this.formatReviewForResponse(review)),
      total_pages: totalPages,
      total_results: totalResults,
    };
  }

  async getTvReviews(
    tvId: number,
    language?: string,
    page: number = 1,
  ) {
    // For now, TV shows use the same structure as movies
    return this.getMovieReviews(tvId, language, page);
  }
}