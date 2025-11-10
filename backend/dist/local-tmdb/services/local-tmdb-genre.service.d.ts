import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbGenreService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getMovieGenres(language?: string): Promise<{
        genres: {
            id: number;
            name: string;
        }[];
    }>;
    getTvGenres(language?: string): Promise<{
        genres: {
            id: number;
            name: string;
        }[];
    }>;
}
