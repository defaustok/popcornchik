import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';
export declare class LocalTmdbReviewsService extends LocalTmdbBaseService {
    constructor(prisma: PrismaService);
    getMovieReviews(movieId: number, language?: string, page?: number): Promise<{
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
    } | null>;
    getTvReviews(tvId: number, language?: string, page?: number): Promise<{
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
    } | null>;
}
