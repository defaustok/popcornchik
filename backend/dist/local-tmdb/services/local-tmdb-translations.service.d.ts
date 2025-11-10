import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbTranslationsService {
    private prisma;
    constructor(prisma: PrismaService);
    getMovieTranslations(movieId: number): Promise<{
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
    } | null>;
    getTvTranslations(tvId: number): Promise<{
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
    } | null>;
}
