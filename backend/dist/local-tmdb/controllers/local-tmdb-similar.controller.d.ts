import { LocalTmdbSimilarService } from '../services/local-tmdb-similar.service';
export declare class LocalTmdbSimilarController {
    private readonly similarService;
    constructor(similarService: LocalTmdbSimilarService);
    getSimilarMovies(movieId: string, language?: string, page?: string, region?: string): Promise<{
        page: number;
        results: ({
            origin_country: any;
            original_name: any;
            first_air_date: any;
            name: any;
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            overview: any;
            popularity: any;
            poster_path: any;
            video: any;
            vote_average: any;
            vote_count: any;
        } | {
            original_title: any;
            release_date: any;
            title: any;
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            overview: any;
            popularity: any;
            poster_path: any;
            video: any;
            vote_average: any;
            vote_count: any;
        })[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getSimilarTvShows(tvId: string, language?: string, page?: string, region?: string): Promise<{
        page: number;
        results: ({
            origin_country: any;
            original_name: any;
            first_air_date: any;
            name: any;
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            overview: any;
            popularity: any;
            poster_path: any;
            video: any;
            vote_average: any;
            vote_count: any;
        } | {
            original_title: any;
            release_date: any;
            title: any;
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            overview: any;
            popularity: any;
            poster_path: any;
            video: any;
            vote_average: any;
            vote_count: any;
        })[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
}
