import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';
export declare class LocalTmdbDetailsService extends LocalTmdbBaseService {
    constructor(prisma: PrismaService);
    getMovieDetails(movieId: number, language?: string, appendToResponse?: string): Promise<any>;
    getTvDetails(tvId: number, language?: string, appendToResponse?: string): Promise<any>;
    private groupWatchProvidersByCountry;
}
