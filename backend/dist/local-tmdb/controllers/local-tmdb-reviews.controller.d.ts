import { LocalTmdbReviewsService } from '../services/local-tmdb-reviews.service';
export declare class LocalTmdbReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: LocalTmdbReviewsService);
    getMovieReviews(movieId: string, language?: string, page?: string): Promise<{
        id: number;
        page: number;
        results: ({
            id: any;
            author: any;
            author_details: any;
            content: any;
            created_at: any;
            iso_639_1: any;
            media_id: any;
            media_title: any;
            media_type: any;
            updated_at: any;
            url: any;
        } | null)[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvReviews(tvId: string, language?: string, page?: string): Promise<{
        id: number;
        page: number;
        results: ({
            id: any;
            author: any;
            author_details: any;
            content: any;
            created_at: any;
            iso_639_1: any;
            media_id: any;
            media_title: any;
            media_type: any;
            updated_at: any;
            url: any;
        } | null)[];
        total_pages: number;
        total_results: number;
    } | {
        status_code: number;
        status_message: string;
    }>;
}
