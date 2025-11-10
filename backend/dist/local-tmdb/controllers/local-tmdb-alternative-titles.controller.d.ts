import { LocalTmdbAlternativeTitlesService } from '../services/local-tmdb-alternative-titles.service';
export declare class LocalTmdbAlternativeTitlesController {
    private readonly alternativeTitlesService;
    constructor(alternativeTitlesService: LocalTmdbAlternativeTitlesService);
    getMovieAlternativeTitles(movieId: string, country?: string): Promise<{
        id: number;
        results: {
            iso_3166_1: any;
            title: any;
            type: any;
        }[];
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvAlternativeTitles(tvId: string, country?: string): Promise<{
        id: number;
        results: {
            iso_3166_1: any;
            title: any;
            type: any;
        }[];
    } | {
        status_code: number;
        status_message: string;
    }>;
}
