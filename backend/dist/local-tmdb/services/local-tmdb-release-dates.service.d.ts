import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbReleaseDatesService {
    private prisma;
    constructor(prisma: PrismaService);
    getMovieReleaseDates(movieId: number): Promise<{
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
    } | null>;
    getTvReleaseDates(tvId: number): Promise<{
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
    } | null>;
}
