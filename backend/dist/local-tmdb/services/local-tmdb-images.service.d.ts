import { PrismaService } from '../../db/prisma.service';
import { LocalTmdbBaseService } from './local-tmdb-base.service';
export declare class LocalTmdbImagesService extends LocalTmdbBaseService {
    constructor(prisma: PrismaService);
    getMovieImages(movieId: number, language?: string, includeImageLanguage?: string): Promise<{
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
    } | null>;
    getTvImages(tvId: number, language?: string, includeImageLanguage?: string): Promise<{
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
    } | null>;
}
