import { LocalTmdbKeywordsService } from '../services/local-tmdb-keywords.service';
export declare class LocalTmdbKeywordsController {
    private readonly keywordsService;
    constructor(keywordsService: LocalTmdbKeywordsService);
    getMovieKeywords(movieId: string): Promise<{
        id: number;
        keywords: {
            id: any;
            name: any;
        }[];
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvKeywords(tvId: string): Promise<{
        id: number;
        keywords: {
            id: any;
            name: any;
        }[];
    } | {
        status_code: number;
        status_message: string;
    }>;
}
