import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';
export declare class LocalTmdbCreditsService extends LocalTmdbBaseService {
    constructor(prisma: PrismaService);
    getMovieCredits(movieId: number, language?: string): Promise<{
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
    } | null>;
    getTvCredits(tvId: number, language?: string): Promise<{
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
    } | null>;
}
