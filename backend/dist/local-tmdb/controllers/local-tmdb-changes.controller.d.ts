import { LocalTmdbChangesService } from '../services/local-tmdb-changes.service';
export declare class LocalTmdbChangesController {
    private readonly changesService;
    constructor(changesService: LocalTmdbChangesService);
    getMovieChanges(movieId: string, startDate?: string, endDate?: string): Promise<{
        changes: never[];
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvChanges(tvId: string, startDate?: string, endDate?: string): Promise<{
        changes: never[];
    } | {
        status_code: number;
        status_message: string;
    }>;
}
