import { LocalTmdbCreditsService } from '../services/local-tmdb-credits.service';
export declare class LocalTmdbCreditsController {
    private readonly creditsService;
    constructor(creditsService: LocalTmdbCreditsService);
    getMovieCredits(movieId: string, language?: string): Promise<{
        id: number;
        cast: ({
            adult: boolean;
            gender: number;
            id: any;
            known_for_department: null;
            name: any;
            original_name: any;
            popularity: any;
            profile_path: any;
            cast_id: any;
            character: any;
            credit_id: any;
            order: any;
        } | null)[];
        crew: ({
            adult: boolean;
            gender: number;
            id: any;
            known_for_department: null;
            name: any;
            original_name: any;
            popularity: any;
            profile_path: any;
            credit_id: any;
            department: any;
            job: any;
        } | null)[];
    } | {
        status_code: number;
        status_message: string;
    }>;
    getTvCredits(tvId: string, language?: string): Promise<{
        id: number;
        cast: ({
            adult: boolean;
            gender: number;
            id: any;
            known_for_department: null;
            name: any;
            original_name: any;
            popularity: any;
            profile_path: any;
            cast_id: any;
            character: any;
            credit_id: any;
            order: any;
        } | null)[];
        crew: ({
            adult: boolean;
            gender: number;
            id: any;
            known_for_department: null;
            name: any;
            original_name: any;
            popularity: any;
            profile_path: any;
            credit_id: any;
            department: any;
            job: any;
        } | null)[];
    } | {
        status_code: number;
        status_message: string;
    }>;
}
