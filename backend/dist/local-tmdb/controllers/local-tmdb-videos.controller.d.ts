import { LocalTmdbVideosService } from '../services/local-tmdb-videos.service';
export declare class LocalTmdbVideosController {
    private readonly videosService;
    constructor(videosService: LocalTmdbVideosService);
    getMovieVideos(movieId: string, language?: string): Promise<{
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
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvVideos(tvId: string, language?: string): Promise<{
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
    } | {
        status_code: number;
        status_message: string;
    }>;
}
