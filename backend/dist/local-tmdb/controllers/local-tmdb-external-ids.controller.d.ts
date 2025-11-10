import { LocalTmdbExternalIdsService } from '../services/local-tmdb-external-ids.service';
export declare class LocalTmdbExternalIdsController {
    private readonly externalIdsService;
    constructor(externalIdsService: LocalTmdbExternalIdsService);
    getMovieExternalIds(movieId: string): Promise<{
        id: number;
        imdb_id: string | null;
        facebook_id: null;
        instagram_id: null;
        twitter_id: null;
        wikidata_id: null;
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvExternalIds(tvId: string): Promise<{
        id: number;
        imdb_id: string | null;
        facebook_id: null;
        instagram_id: null;
        twitter_id: null;
        wikidata_id: null;
    } | {
        status_code: number;
        status_message: string;
    }>;
}
