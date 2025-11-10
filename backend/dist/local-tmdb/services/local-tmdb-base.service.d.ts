import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbBaseService {
    protected prisma: PrismaService;
    constructor(prisma: PrismaService);
    protected parseLanguageWithUkrainianFallback(language: string): {
        iso6391: string;
        iso31661?: string;
    };
    protected findTranslationWithUkrainianFallback(translations: any[], language: string): any;
    protected formatVideoForResponse(video: any, language?: string): {
        adult: any;
        backdrop_path: any;
        belongs_to_collection: {
            id: any;
            name: any;
            poster_path: any;
            backdrop_path: any;
        } | null;
        budget: any;
        genres: any;
        homepage: any;
        id: any;
        imdb_id: any;
        original_language: any;
        original_title: any;
        overview: any;
        popularity: any;
        poster_path: any;
        production_companies: any;
        production_countries: any;
        release_date: any;
        revenue: any;
        runtime: any;
        spoken_languages: any;
        status: any;
        tagline: any;
        title: any;
        video: any;
        vote_average: any;
        vote_count: any;
    } | null;
    protected formatPersonForResponse(person: any, language?: string): {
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
    } | null;
    protected formatCrewForResponse(crew: any, language?: string): {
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
    } | null;
    protected formatImageForResponse(image: any, imageType: string): {
        aspect_ratio: any;
        file_path: any;
        height: any;
        iso_639_1: any;
        vote_average: any;
        vote_count: any;
        width: any;
    } | null;
    protected formatVideoForMediaResponse(video: any, language?: string): {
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
    } | null;
    protected formatReviewForResponse(review: any): {
        id: any;
        author: any;
        author_details: any;
        content: any;
        created_at: any;
        iso_639_1: any;
        media_id: any;
        media_title: any;
        media_type: any;
        updated_at: any;
        url: any;
    } | null;
}
