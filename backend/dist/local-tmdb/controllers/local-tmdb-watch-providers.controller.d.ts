import { LocalTmdbWatchProvidersService } from '../services/local-tmdb-watch-providers.service';
export declare class LocalTmdbWatchProvidersController {
    private readonly watchProvidersService;
    constructor(watchProvidersService: LocalTmdbWatchProvidersService);
    getMovieWatchProviders(movieId: string): Promise<{
        id: number;
        results: {
            US: {
                buy: any[];
                rent: any[];
                flatrate: any[];
            };
        };
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvWatchProviders(tvId: string): Promise<{
        id: number;
        results: {
            US: {
                buy: any[];
                rent: any[];
                flatrate: any[];
            };
        };
    } | {
        status_code: number;
        status_message: string;
    }>;
}
