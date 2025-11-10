import { LocalTmdbImagesService } from '../services/local-tmdb-images.service';
export declare class LocalTmdbImagesController {
    private readonly imagesService;
    constructor(imagesService: LocalTmdbImagesService);
    getMovieImages(movieId: string, language?: string, includeImageLanguage?: string): Promise<{
        id: number;
        backdrops: ({
            aspect_ratio: any;
            file_path: any;
            height: any;
            iso_639_1: any;
            vote_average: any;
            vote_count: any;
            width: any;
        } | null)[];
        logos: ({
            aspect_ratio: any;
            file_path: any;
            height: any;
            iso_639_1: any;
            vote_average: any;
            vote_count: any;
            width: any;
        } | null)[];
        posters: ({
            aspect_ratio: any;
            file_path: any;
            height: any;
            iso_639_1: any;
            vote_average: any;
            vote_count: any;
            width: any;
        } | null)[];
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvImages(tvId: string, language?: string, includeImageLanguage?: string): Promise<{
        id: number;
        backdrops: ({
            aspect_ratio: any;
            file_path: any;
            height: any;
            iso_639_1: any;
            vote_average: any;
            vote_count: any;
            width: any;
        } | null)[];
        logos: ({
            aspect_ratio: any;
            file_path: any;
            height: any;
            iso_639_1: any;
            vote_average: any;
            vote_count: any;
            width: any;
        } | null)[];
        posters: ({
            aspect_ratio: any;
            file_path: any;
            height: any;
            iso_639_1: any;
            vote_average: any;
            vote_count: any;
            width: any;
        } | null)[];
    } | {
        status_code: number;
        status_message: string;
    }>;
}
