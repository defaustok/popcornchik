import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbCollectionService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getCollectionDetails(collectionId: number, language?: string): Promise<{
        id: number;
        name: string;
        original_language: string | null;
        original_name: string | null;
        overview: string | null;
        poster_path: any;
        backdrop_path: any;
        parts: {
            adult: any;
            backdrop_path: any;
            id: any;
            title: any;
            original_title: any;
            overview: any;
            poster_path: any;
            media_type: any;
            original_language: any;
            genre_ids: any;
            popularity: any;
            release_date: any;
            video: any;
            vote_average: any;
            vote_count: any;
        }[];
    } | null>;
    getCollectionImages(collectionId: number): Promise<{
        id: number;
        backdrops: {
            aspect_ratio: number;
            height: number;
            iso_639_1: null;
            file_path: string;
            vote_average: number;
            vote_count: number;
            width: number;
        }[];
        posters: {
            aspect_ratio: number;
            height: number;
            iso_639_1: null;
            file_path: string;
            vote_average: number;
            vote_count: number;
            width: number;
        }[];
    } | null>;
    getCollectionTranslations(collectionId: number): Promise<{
        id: number;
        translations: {
            iso_3166_1: string;
            iso_639_1: string;
            name: string | null;
            english_name: string | null;
            data: {
                title: string | null;
                overview: string | null;
                homepage: null;
                poster_path: any;
                backdrop_path: any;
            };
        }[];
    } | null>;
}
