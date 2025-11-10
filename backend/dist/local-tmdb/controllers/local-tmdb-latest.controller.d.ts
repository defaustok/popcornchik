import { LocalTmdbLatestService } from '../services/local-tmdb-latest.service';
export declare class LocalTmdbLatestController {
    private readonly latestService;
    constructor(latestService: LocalTmdbLatestService);
    getLatestMovie(language?: string): Promise<{
        adult: any;
        backdrop_path: any;
        belongs_to_collection: {
            id: any;
            name: any;
            poster_path: any;
            backdrop_path: any;
        } | null;
        budget: any;
        genres: any;
        homepage: any;
        id: any;
        imdb_id: any;
        original_language: any;
        original_title: any;
        overview: any;
        popularity: any;
        poster_path: any;
        production_companies: any;
        production_countries: any;
        release_date: any;
        revenue: any;
        runtime: any;
        spoken_languages: any;
        status: any;
        tagline: any;
        title: any;
        video: any;
        vote_average: any;
        vote_count: any;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getLatestTvShow(language?: string): Promise<{
        adult: any;
        backdrop_path: any;
        belongs_to_collection: {
            id: any;
            name: any;
            poster_path: any;
            backdrop_path: any;
        } | null;
        budget: any;
        genres: any;
        homepage: any;
        id: any;
        imdb_id: any;
        original_language: any;
        original_title: any;
        overview: any;
        popularity: any;
        poster_path: any;
        production_companies: any;
        production_countries: any;
        release_date: any;
        revenue: any;
        runtime: any;
        spoken_languages: any;
        status: any;
        tagline: any;
        title: any;
        video: any;
        vote_average: any;
        vote_count: any;
    } | {
        status_code: number;
        status_message: string;
    }>;
}
