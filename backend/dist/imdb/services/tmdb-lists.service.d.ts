import { PrismaService } from '../../db/prisma.service';
export declare class TMDBListsService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    storeMovieLists(tmdbId: number, mediaType: 'movie' | 'tv', language?: string): Promise<void>;
    storeTvLists(tmdbId: number, mediaType: 'movie' | 'tv', language?: string): Promise<void>;
    private processList;
    storeListTranslations(listTmdbId: number, translationsData: any[]): Promise<void>;
    getVideoLists(videoId: number): Promise<any[]>;
}
