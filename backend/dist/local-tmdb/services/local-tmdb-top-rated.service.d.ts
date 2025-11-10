import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbTopRatedService {
    private prisma;
    constructor(prisma: PrismaService);
    private formatVideoForList;
    getTopRatedMovies(page?: number, language?: string, region?: string): Promise<{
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
        }[];
        total_pages: number;
        total_results: number;
    }>;
}
