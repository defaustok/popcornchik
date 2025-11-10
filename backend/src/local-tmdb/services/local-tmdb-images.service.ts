import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';

@Injectable()
export class LocalTmdbImagesService extends LocalTmdbBaseService {
  constructor(prisma: PrismaService) {
    super(prisma);
  }

  async getMovieImages(movieId: number, language?: string, includeImageLanguage?: string) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        images: {
          include: {
            image: true,
          },
        },
      },
    });

    if (!video) {
      return null;
    }

    const backdrops = video.images?.filter((img: any) => img.imageType === 'backdrop') || [];
    const logos = video.images?.filter((img: any) => img.imageType === 'logo') || [];
    const posters = video.images?.filter((img: any) => img.imageType === 'poster') || [];

    return {
      id: video.id,
      backdrops: backdrops.map((img: any) => this.formatImageForResponse(img, 'backdrop')),
      logos: logos.map((img: any) => this.formatImageForResponse(img, 'logo')),
      posters: posters.map((img: any) => this.formatImageForResponse(img, 'poster')),
    };
  }

  async getTvImages(tvId: number, language?: string, includeImageLanguage?: string) {
    // For now, TV shows use the same structure as movies
    return this.getMovieImages(tvId, language, includeImageLanguage);
  }
}