import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbAccountService {
  constructor(private prisma: PrismaService) {}

  private formatVideoForAccount(video: any, language?: string) {
    // Parse language parameter to get iso6391 and iso31661 codes
    let iso6391: string | undefined;
    let iso31661: string | undefined;
    if (language) {
      const [lang, region] = language.split('-');
      iso6391 = lang;
      iso31661 = region;
    }

    // Find collection translation if available
    const collectionTranslation = video.collection?.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
    });

    return {
      adult: video.adult,
      backdrop_path: collectionTranslation?.backdropPath || video.collection?.backdropPath || null,
      genre_ids: video.genres?.map((vg: any) => vg.genre.id) || [],
      id: video.id,
      original_language: video.originalLanguage,
      original_title: video.originalTitle,
      overview: video.translations?.[0]?.overview || video.overview,
      popularity: video.popularity,
      poster_path: collectionTranslation?.posterPath || video.collection?.posterPath || null,
      release_date: video.releaseDate,
      title: video.translations?.[0]?.title || video.originalTitle,
      video: video.video,
      vote_average: video.voteAverage,
      vote_count: video.voteCount,
    };
  }

  async getAccountDetails(sessionId: string) {
    // For now, return a mock account as we don't have user authentication
    return {
      avatar: {
        gravatar: {
          hash: 'c9e9fc152a781043f6a6e36e6b738d4e',
        },
        tmdb: {
          avatar_path: null,
        },
      },
      id: 1,
      iso_639_1: 'en',
      iso_3166_1: 'US',
      name: 'Guest User',
      include_adult: false,
      username: 'guest',
    };
  }

  async getFavoriteMovies(accountId: number, page: number = 1, language?: string) {
    // For now, return empty favorites as we don't have user-specific data
    return {
      page,
      results: [],
      total_pages: 0,
      total_results: 0,
    };
  }

  async getFavoriteTvShows(accountId: number, page: number = 1, language?: string) {
    // For now, return empty favorites as we don't have user-specific data
    return {
      page,
      results: [],
      total_pages: 0,
      total_results: 0,
    };
  }

  async getWatchlistMovies(accountId: number, page: number = 1, language?: string) {
    // For now, return empty watchlist as we don't have user-specific data
    return {
      page,
      results: [],
      total_pages: 0,
      total_results: 0,
    };
  }

  async getWatchlistTvShows(accountId: number, page: number = 1, language?: string) {
    // For now, return empty watchlist as we don't have user-specific data
    return {
      page,
      results: [],
      total_pages: 0,
      total_results: 0,
    };
  }

  async getRatedMovies(accountId: number, page: number = 1, language?: string) {
    // For now, return empty rated movies as we don't have user-specific data
    return {
      page,
      results: [],
      total_pages: 0,
      total_results: 0,
    };
  }

  async getRatedTvShows(accountId: number, page: number = 1, language?: string) {
    // For now, return empty rated TV shows as we don't have user-specific data
    return {
      page,
      results: [],
      total_pages: 0,
      total_results: 0,
    };
  }
}