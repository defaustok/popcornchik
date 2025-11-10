import { LocalTmdbDetailsService } from '../services/local-tmdb-details.service';
export declare class LocalTmdbDetailsController {
    private readonly detailsService;
    constructor(detailsService: LocalTmdbDetailsService);
    getMovieDetails(movieId: string, language?: string, appendToResponse?: string): Promise<any>;
    getTvDetails(tvId: string, language?: string, appendToResponse?: string): Promise<any>;
}
