import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbSimilarService {
    private prisma;
    constructor(prisma: PrismaService);
    private formatVideoForSimilar;
    getSimilarMovies(movieId: number, page?: number, language?: string, region?: string): Promise<{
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
    } | null>;
    getSimilarTvShows(tvId: number, page?: number, language?: string, region?: string): Promise<{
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
    } | null>;
}
