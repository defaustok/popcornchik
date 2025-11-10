import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbKeywordsService {
    private prisma;
    constructor(prisma: PrismaService);
    getMovieKeywords(movieId: number): Promise<{
        id: number;
        keywords: {
            id: any;
            name: any;
        }[];
    } | null>;
    getTvKeywords(tvId: number): Promise<{
        id: number;
        keywords: {
            id: any;
            name: any;
        }[];
    } | null>;
}
