import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbTvService {
    private prisma;
    constructor(prisma: PrismaService);
    private formatTvShowForList;
    getPopularTvShows(page?: number, language?: string, region?: string): Promise<{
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
    getTopRatedTvShows(page?: number, language?: string, region?: string): Promise<{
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
    getTrendingTvShows(timeWindow?: string, page?: number, language?: string): Promise<{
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
}
