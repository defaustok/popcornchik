import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';
import { normalizeLanguageCode, isUkrainianLanguageCode } from '../../common/utils/language.utils';

@Injectable()
export class LocalTmdbDetailsService extends LocalTmdbBaseService {
  constructor(prisma: PrismaService) {
    super(prisma);
  }

  async getMovieDetails(movieId: number, language?: string, appendToResponse?: string) {
    const video = await this.prisma.video.findUnique({
      where: { id: movieId },
      include: {
        collection: {
        include: {
          translations: true,
        },
      },
        genres: {
          include: {
            genre: {
              include: {
                translations: true,
              },
            },
          },
        },

        companies: {
          include: {
            company: true,
          },
        },
        countries: {
          include: {
            country: true,
          },
        },
        languages: {
          include: {
            language: true,
          },
        },
        cast: {
          include: {
            person: {
              include: {
                translations: true,
              },
            },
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
        images: {
          include: {
            image: true,
          },
        },
        videos: true,
        keywords: {
          include: {
            keyword: true,
          },
        },
        reviews: {
          include: {
            review: true,
          },
        },
        alternativeTitles: true,
        releaseDates: true,
        watchProviders: {
          include: {
            provider: true,
          },
        },
        translations: {
          include: {
            translation: true,
          },
        },
      },
    });

    if (!video) {
      return null;
    }

    const baseResponse = this.formatVideoForResponse(video, language);

    // Handle append_to_response
    if (appendToResponse) {
      const appendOptions = appendToResponse.split(',');
      const additionalData: any = {};
      
      if (appendOptions.includes('credits')) {
        additionalData.credits = {
          cast: video.cast?.sort((a: any, b: any) => (a.order || 999) - (b.order || 999)).map((cast: any) => this.formatPersonForResponse(cast, language)) || [],
          crew: video.crew?.map((crew: any) => this.formatCrewForResponse(crew, language)) || [],
        };
      }

      if (appendOptions.includes('images')) {
        additionalData.images = {
          backdrops: video.images?.filter((img: any) => img.imageType === 'backdrop').sort((a: any, b: any) => (b.image?.voteAverage || 0) - (a.image?.voteAverage || 0)).map((img: any) => this.formatImageForResponse(img, 'backdrop')) || [],
          logos: video.images?.filter((img: any) => img.imageType === 'logo').sort((a: any, b: any) => (b.image?.voteAverage || 0) - (a.image?.voteAverage || 0)).map((img: any) => this.formatImageForResponse(img, 'logo')) || [],
          posters: video.images?.filter((img: any) => img.imageType === 'poster').sort((a: any, b: any) => (b.image?.voteAverage || 0) - (a.image?.voteAverage || 0)).map((img: any) => this.formatImageForResponse(img, 'poster')) || [],
        };
      }

      if (appendOptions.includes('videos')) {
        // Filter videos by language if language parameter is provided
        let filteredVideos = video.videos;
        if (language) {
          const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language);
          filteredVideos = video.videos?.filter((v: any) => {
            // For Ukrainian variants, handle the normalized uk-UK
            if (iso6391 === 'uk') {
              return v.iso6391 === 'uk' && (v.iso31661 === 'UK' || v.iso31661 === 'UA');
            }
            // For other languages, match both language and country codes
            return v.iso6391 === iso6391 && v.iso31661 === iso31661;
          }) || [];
        }
        
        additionalData.videos = {
          results: filteredVideos.map((video: any) => this.formatVideoForMediaResponse(video, language)) || [],
        };
      }

      if (appendOptions.includes('keywords')) {
        additionalData.keywords = {
          results: video.keywords?.map((keyword: any) => ({
            id: keyword.keyword.id,
            name: keyword.keyword.name,
          })) || [],
        };
      }

      if (appendOptions.includes('reviews')) {
        additionalData.reviews = {
          page: 1,
          results: video.reviews?.slice(0, 20).map((review: any) => this.formatReviewForResponse(review)) || [],
          total_pages: Math.ceil(video.reviews?.length / 20) || 0,
          total_results: video.reviews?.length || 0,
        };
      }

      if (appendOptions.includes('alternative_titles')) {
        additionalData.alternative_titles = {
          results: video.alternativeTitles?.map((title: any) => ({
            iso_3166_1: title.iso3166,
            title: title.title,
            type: title.type,
          })) || [],
        };
      }

      if (appendOptions.includes('release_dates')) {
        additionalData.release_dates = {
          results: video.releaseDates?.map((release: any) => ({
            iso_3166_1: release.country,
            release_dates: [{
              certification: '',
              iso_639_1: language || 'en',
              note: release.note,
              release_date: release.releaseDate,
              type: release.type,
            }],
          })) || [],
        };
      }

      if (appendOptions.includes('watch/providers')) {
        additionalData['watch/providers'] = {
          results: this.groupWatchProvidersByCountry(video.watchProviders),
        };
      }

      // Merge additional data with base response
      return { ...baseResponse, ...additionalData };
    }

    return baseResponse;
  }

  async getTvDetails(tvId: number, language?: string, appendToResponse?: string) {
    // For now, TV shows use the same structure as movies
    // In a real implementation, you'd have separate TV show models
    return this.getMovieDetails(tvId, language, appendToResponse);
  }

  private groupWatchProvidersByCountry(watchProviders: any[]) {
    const grouped: any = {};
    
    watchProviders?.forEach((wp: any) => {
      if (!grouped[wp.country]) {
        grouped[wp.country] = {
          link: '',
          buy: [],
          flatrate: [],
          rent: [],
        };
      }

      const providerData = {
        logo_path: wp.provider.logoPath,
        provider_id: wp.provider.providerId,
        provider_name: wp.provider.name,
        display_priority: 0,
      };

      switch (wp.providerType) {
        case 'buy':
          grouped[wp.country].buy.push(providerData);
          break;
        case 'flatrate':
          grouped[wp.country].flatrate.push(providerData);
          break;
        case 'rent':
          grouped[wp.country].rent.push(providerData);
          break;
      }
    });

    return grouped;
  }
}