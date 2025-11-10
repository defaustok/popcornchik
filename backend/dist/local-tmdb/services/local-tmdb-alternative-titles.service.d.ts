import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbAlternativeTitlesService {
    private prisma;
    constructor(prisma: PrismaService);
    getMovieAlternativeTitles(movieId: number, country?: string): Promise<{
        id: number;
        results: {
            iso_3166_1: any;
            title: any;
            type: any;
        }[];
    } | null>;
    getTvAlternativeTitles(tvId: number, country?: string): Promise<{
        id: number;
        results: {
            iso_3166_1: any;
            title: any;
            type: any;
        }[];
    } | null>;
}
