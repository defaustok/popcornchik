import { LocalTmdbAccountStatesService } from '../services/local-tmdb-account-states.service';
export declare class LocalTmdbAccountStatesController {
    private readonly accountStatesService;
    constructor(accountStatesService: LocalTmdbAccountStatesService);
    getMovieAccountStates(movieId: string, sessionId?: string): Promise<{
        id: number;
        favorite: boolean;
        rated: {
            value: boolean;
        };
        watchlist: boolean;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvAccountStates(tvId: string, sessionId?: string): Promise<{
        id: number;
        favorite: boolean;
        rated: {
            value: boolean;
        };
        watchlist: boolean;
    } | {
        status_code: number;
        status_message: string;
    }>;
}
