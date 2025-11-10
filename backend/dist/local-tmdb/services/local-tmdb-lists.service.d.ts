import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';
export declare class LocalTmdbListsService extends LocalTmdbBaseService {
    constructor(prisma: PrismaService);
    private formatVideoForList;
    getMovieLists(movieId: number, page?: number, language?: string): Promise<{
        id: number;
        page: number;
        results: {
            description: any;
            favorite_count: any;
            id: any;
            item_count: any;
            iso_639_1: any;
            list_type: any;
            name: any;
            poster_path: any;
        }[];
        total_pages: number;
        total_results: number;
    } | null>;
    getTvLists(tvId: number, page?: number, language?: string): Promise<{
        id: number;
        page: number;
        results: {
            description: any;
            favorite_count: any;
            id: any;
            item_count: any;
            iso_639_1: any;
            list_type: any;
            name: any;
            poster_path: any;
        }[];
        total_pages: number;
        total_results: number;
    } | null>;
}
