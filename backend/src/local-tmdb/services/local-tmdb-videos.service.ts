import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';

@Injectable()
export class LocalTmdbVideosService extends LocalTmdbBaseService {
  constructor(prisma: PrismaService) {
    super(prisma);
  }

  async getMovieVideos(movieId: number, language?: string) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        videos: {
          orderBy: {
            publishedAt: 'desc',
          },
        },
      },
    });

    if (!video) {
      return null;
    }

    // Parse language parameter with Ukrainian fallback
    const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language || '');

    // Filter videos by language if language parameter is provided
    let filteredVideos = video.videos || [];
    if (iso6391) {
      // For Ukrainian language variants, be more flexible with region matching
      if (iso6391 === 'uk') {
        // First try to find videos with exact region match
        let ukrainianVideos = filteredVideos.filter((v: any) => v.iso6391 === 'uk');
        
        if (iso31661 && ukrainianVideos.length > 0) {
          const exactRegionMatch = ukrainianVideos.filter((v: any) => v.iso31661 === iso31661);
          if (exactRegionMatch.length > 0) {
            filteredVideos = exactRegionMatch;
          } else {
            // If no exact region match, fall back to any Ukrainian videos
            // Try UA region first (most common for Ukrainian content)
            const uaVideos = ukrainianVideos.filter((v: any) => v.iso31661 === 'UA');
            if (uaVideos.length > 0) {
              filteredVideos = uaVideos;
            } else {
              // Fall back to any Ukrainian videos regardless of region
              filteredVideos = ukrainianVideos;
            }
          }
        } else {
          // No region specified, return all Ukrainian videos
          filteredVideos = ukrainianVideos;
        }
      } else {
        // For other languages, use the original logic
        filteredVideos = filteredVideos.filter((v: any) => v.iso6391 === iso6391);
        if (iso31661) {
          filteredVideos = filteredVideos.filter((v: any) => v.iso31661 === iso31661);
        }
      }
    }

    return {
      id: video.id,
      results: filteredVideos.map((video: any) => this.formatVideoForMediaResponse(video)) || [],
    };
  }

  async getTvVideos(tvId: number, language?: string) {
    // For now, TV shows use the same structure as movies
    return this.getMovieVideos(tvId, language);
  }
}