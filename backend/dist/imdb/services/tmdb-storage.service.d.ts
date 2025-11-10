import { PrismaService } from '../../db/prisma.service';
import { TMDBCompleteData } from '../types/tmdb.types';
import { TMDBListsService } from './tmdb-lists.service';
export declare class TMDBStorageService {
    private readonly prisma;
    private readonly tmdbListsService;
    private readonly logger;
    constructor(prisma: PrismaService, tmdbListsService: TMDBListsService);
    storeCompleteData(tmdbId: number, mediaType: 'movie' | 'tv', data: TMDBCompleteData): Promise<void>;
    private getVideoId;
    private updateVideoDetails;
    private storeIndividualComponents;
    private storeCredits;
    private storeImages;
    private storeKeywords;
    private storeVideos;
    private storeTranslations;
    private storeAlternativeTitles;
    private storeReviews;
    private storeWatchProviders;
    private storeGenres;
    private storeProductionCompanies;
    private storeProductionCountries;
    private storeLanguages;
    checkTranslationsExist(tmdbId: number, mediaType: 'movie' | 'tv', languages: string[]): Promise<boolean>;
    checkBasicDataExists(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<boolean>;
    getLanguageData(tmdbId: number, mediaType: 'movie' | 'tv', language: string): Promise<any>;
    storeCollection(tx: any, collectionId: number, collectionData: {
        details: Record<string, any>;
        translations: {
            translations: any[];
        };
        images: {
            posters: any[];
            backdrops: any[];
        };
    }, language?: string): Promise<void>;
    getStoredData(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<{}>;
}
