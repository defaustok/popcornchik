import { CollectionInfoResponse, CollectionImagesResponse } from 'moviedb-promise';
export declare class TMDBCollectionsService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchCollectionDetails(collectionId: number, language?: string): Promise<CollectionInfoResponse>;
    fetchCollectionTranslations(collectionId: number): Promise<{
        translations: any[];
    }>;
    fetchCollectionImages(collectionId: number): Promise<CollectionImagesResponse>;
    fetchMultiLanguageCollectionData(collectionId: number, languages?: string[]): Promise<{
        details: Record<string, CollectionInfoResponse>;
        translations: {
            translations: any[];
        };
        images: CollectionImagesResponse;
    }>;
}
