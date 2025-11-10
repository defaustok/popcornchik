import { LocalTmdbTvService } from '../services/local-tmdb-tv.service';
export declare class LocalTmdbTvController {
    private readonly tvService;
    constructor(tvService: LocalTmdbTvService);
    getPopularTvShows(page?: string, language?: string, region?: string): Promise<{
        page: number;
        results: {
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            original_name: any;
            overview: any;
            popularity: any;
            poster_path: any;
            first_air_date: any;
            name: any;
            video: any;
            vote_average: any;
            vote_count: any;
            media_type: string;
        }[];
        total_pages: number;
        total_results: number;
    }>;
    getTopRatedTvShows(page?: string, language?: string, region?: string): Promise<{
        page: number;
        results: {
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            original_name: any;
            overview: any;
            popularity: any;
            poster_path: any;
            first_air_date: any;
            name: any;
            video: any;
            vote_average: any;
            vote_count: any;
            media_type: string;
        }[];
        total_pages: number;
        total_results: number;
    }>;
    getTrendingTvShows(timeWindow: string, page?: string, language?: string): Promise<{
        page: number;
        results: {
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            original_name: any;
            overview: any;
            popularity: any;
            poster_path: any;
            first_air_date: any;
            name: any;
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
