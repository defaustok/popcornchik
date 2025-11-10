import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbWatchProvidersService {
    private prisma;
    constructor(prisma: PrismaService);
    getMovieWatchProviders(movieId: number): Promise<{
        id: number;
        results: {
            US: {
                buy: any[];
                rent: any[];
                flatrate: any[];
            };
        };
    } | null>;
    getTvWatchProviders(tvId: number): Promise<{
        id: number;
        results: {
            US: {
                buy: any[];
                rent: any[];
                flatrate: any[];
            };
        };
    } | null>;
}
