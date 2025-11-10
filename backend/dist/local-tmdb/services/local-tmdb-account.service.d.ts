import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbAccountService {
    private prisma;
    constructor(prisma: PrismaService);
    private formatVideoForAccount;
    getAccountDetails(sessionId: string): Promise<{
        avatar: {
            gravatar: {
                hash: string;
            };
            tmdb: {
                avatar_path: null;
            };
        };
        id: number;
        iso_639_1: string;
        iso_3166_1: string;
        name: string;
        include_adult: boolean;
        username: string;
    }>;
    getFavoriteMovies(accountId: number, page?: number, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    }>;
    getFavoriteTvShows(accountId: number, page?: number, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    }>;
    getWatchlistMovies(accountId: number, page?: number, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    }>;
    getWatchlistTvShows(accountId: number, page?: number, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    }>;
    getRatedMovies(accountId: number, page?: number, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    }>;
    getRatedTvShows(accountId: number, page?: number, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    }>;
}
