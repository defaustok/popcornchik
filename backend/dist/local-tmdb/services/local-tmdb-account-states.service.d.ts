import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbAccountStatesService {
    private prisma;
    constructor(prisma: PrismaService);
    getMovieAccountStates(movieId: number, sessionId?: string): Promise<{
        id: number;
        favorite: boolean;
        rated: {
            value: boolean;
        };
        watchlist: boolean;
    } | null>;
    getTvAccountStates(tvId: number, sessionId?: string): Promise<{
        id: number;
        favorite: boolean;
        rated: {
            value: boolean;
        };
        watchlist: boolean;
    } | null>;
}
