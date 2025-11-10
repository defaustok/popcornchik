import { LocalTmdbAccountService } from '../services/local-tmdb-account.service';
export declare class LocalTmdbAccountController {
    private readonly accountService;
    constructor(accountService: LocalTmdbAccountService);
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
    } | {
        status_code: number;
        status_message: string;
    }>;
    getFavoriteMovies(accountId: string, sessionId: string, page?: string, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getFavoriteTvShows(accountId: string, sessionId: string, page?: string, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getWatchlistMovies(accountId: string, sessionId: string, page?: string, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getWatchlistTvShows(accountId: string, sessionId: string, page?: string, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getRatedMovies(accountId: string, sessionId: string, page?: string, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getRatedTvShows(accountId: string, sessionId: string, page?: string, language?: string): Promise<{
        page: number;
        results: never[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
}
