import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';
export declare class LocalTmdbVideosService extends LocalTmdbBaseService {
    constructor(prisma: PrismaService);
    getMovieVideos(movieId: number, language?: string): Promise<{
        id: number;
        results: ({
            id: any;
            iso_639_1: any;
            iso_3166_1: any;
            key: any;
            name: any;
            official: any;
            published_at: any;
            site: any;
            size: any;
            type: any;
        } | null)[];
    } | null>;
    getTvVideos(tvId: number, language?: string): Promise<{
        id: number;
        results: ({
            id: any;
            iso_639_1: any;
            iso_3166_1: any;
            key: any;
            name: any;
            official: any;
            published_at: any;
            site: any;
            size: any;
            type: any;
        } | null)[];
    } | null>;
}
