import { LocalTmdbTranslationsService } from '../services/local-tmdb-translations.service';
export declare class LocalTmdbTranslationsController {
    private readonly translationsService;
    constructor(translationsService: LocalTmdbTranslationsService);
    getMovieTranslations(movieId: string): Promise<{
        id: number;
        translations: {
            iso_3166_1: any;
            iso_639_1: any;
            name: any;
            english_name: any;
            data: {
                homepage: any;
                overview: any;
                runtime: any;
                tagline: any;
                title: any;
            };
        }[];
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvTranslations(tvId: string): Promise<{
        id: number;
        translations: {
            iso_3166_1: any;
            iso_639_1: any;
            name: any;
            english_name: any;
            data: {
                homepage: any;
                overview: any;
                runtime: any;
                tagline: any;
                title: any;
            };
        }[];
    } | {
        status_code: number;
        status_message: string;
    }>;
}
