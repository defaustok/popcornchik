import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbChangesService {
    private prisma;
    constructor(prisma: PrismaService);
    getMovieChanges(movieId: number, startDate?: string, endDate?: string): Promise<{
        changes: never[];
    } | null>;
    getTvChanges(tvId: number, startDate?: string, endDate?: string): Promise<{
        changes: never[];
    } | null>;
}
