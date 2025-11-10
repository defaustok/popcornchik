import { LocalTmdbListsService } from '../services/local-tmdb-lists.service';
export declare class LocalTmdbListsController {
    private readonly listsService;
    constructor(listsService: LocalTmdbListsService);
    getMovieLists(movieId: string, page?: string, language?: string): Promise<{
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
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvLists(tvId: string, page?: string, language?: string): Promise<{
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
    } | {
        status_code: number;
        status_message: string;
    }>;
}
