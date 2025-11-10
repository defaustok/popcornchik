import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbWatchProvidersService {
  constructor(private prisma: PrismaService) {}

  async getMovieWatchProviders(movieId: number) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        watchProviders: {
          include: {
            provider: true,
          },
        },
      },
    });

    if (!video) {
      return null;
    }

    // Group watch providers by type (buy, rent, flatrate)
    const providersByType = {
      buy: [] as any[],
      rent: [] as any[],
      flatrate: [] as any[],
    };

    video.watchProviders?.forEach((provider: any) => {
      const providerData = {
        logo_path: provider.provider.logoPath,
        provider_id: provider.provider.id,
        provider_name: provider.provider.name,
        display_priority: 0, // Default display priority
      };

      // Add to appropriate type based on provider type
      if (provider.providerType === 'buy') {
        providersByType.buy.push(providerData);
      } else if (provider.providerType === 'rent') {
        providersByType.rent.push(providerData);
      } else if (provider.providerType === 'flatrate') {
        providersByType.flatrate.push(providerData);
      }
    });

    return {
      id: video.id,
      results: {
        US: providersByType, // Default to US, can be expanded for other countries
      },
    };
  }

  async getTvWatchProviders(tvId: number) {
    // For now, TV shows use the same structure as movies
    return this.getMovieWatchProviders(tvId);
  }
}