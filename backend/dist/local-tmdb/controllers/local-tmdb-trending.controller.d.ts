import { LocalTmdbTrendingService } from '../services/local-tmdb-trending.service';
export declare class LocalTmdbTrendingController {
    private readonly trendingService;
    constructor(trendingService: LocalTmdbTrendingService);
    getTrendingMovies(timeWindow: string, language?: string, page?: string): Promise<{
        page: number;
        results: {
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            original_title: any;
            overview: any;
            popularity: any;
            poster_path: any;
            release_date: any;
            title: any;
            video: any;
            vote_average: any;
            vote_count: any;
            media_type: string;
        }[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
}
