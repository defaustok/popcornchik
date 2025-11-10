import { LocalTmdbReleaseDatesService } from '../services/local-tmdb-release-dates.service';
export declare class LocalTmdbReleaseDatesController {
    private readonly releaseDatesService;
    constructor(releaseDatesService: LocalTmdbReleaseDatesService);
    getMovieReleaseDates(movieId: string): Promise<{
        id: number;
        results: {
            iso_3166_1: any;
            release_dates: {
                certification: string;
                iso_639_1: null;
                note: any;
                release_date: any;
                type: any;
            }[];
        }[];
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvReleaseDates(tvId: string): Promise<{
        id: number;
        results: {
            iso_3166_1: any;
            release_dates: {
                certification: string;
                iso_639_1: null;
                note: any;
                release_date: any;
                type: any;
            }[];
        }[];
    } | {
        status_code: number;
        status_message: string;
    }>;
}
