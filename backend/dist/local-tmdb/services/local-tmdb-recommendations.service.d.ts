import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbRecommendationsService {
    private prisma;
    constructor(prisma: PrismaService);
    private formatVideoForRecommendation;
    getMovieRecommendations(movieId: number, page?: number, language?: string): Promise<{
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
            vote_average: any;
            vote_count: any;
        } | {
            original_title: any;
            release_date: any;
            title: any;
            video: any;
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            overview: any;
            popularity: any;
            poster_path: any;
            vote_average: any;
            vote_count: any;
        })[];
        total_pages: number;
        total_results: number;
    } | null>;
    getTvRecommendations(tvId: number, page?: number, language?: string): Promise<{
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
            vote_average: any;
            vote_count: any;
        } | {
            original_title: any;
            release_date: any;
            title: any;
            video: any;
            adult: any;
            backdrop_path: any;
            genre_ids: any;
            id: any;
            original_language: any;
            overview: any;
            popularity: any;
            poster_path: any;
            vote_average: any;
            vote_count: any;
        })[];
        total_pages: number;
        total_results: number;
    } | null>;
}
