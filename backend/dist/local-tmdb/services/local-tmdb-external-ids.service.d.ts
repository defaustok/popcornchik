import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbExternalIdsService {
    private prisma;
    constructor(prisma: PrismaService);
    getMovieExternalIds(movieId: number): Promise<{
        id: number;
        imdb_id: string | null;
        facebook_id: null;
        instagram_id: null;
        twitter_id: null;
        wikidata_id: null;
    } | null>;
    getTvExternalIds(tvId: number): Promise<{
        id: number;
        imdb_id: string | null;
        facebook_id: null;
        instagram_id: null;
        twitter_id: null;
        wikidata_id: null;
    } | null>;
}
