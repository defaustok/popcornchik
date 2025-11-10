"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TMDBCollectionsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBCollectionsService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBCollectionsService = TMDBCollectionsService_1 = class TMDBCollectionsService {
    logger = new common_1.Logger(TMDBCollectionsService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async fetchCollectionDetails(collectionId, language = 'en') {
        try {
            const data = await this.tmdbClient.collectionInfo({
                id: collectionId,
                language,
            });
            this.logger.debug(`Fetched collection details for ID: ${collectionId} in language: ${language}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch collection details for ID: ${collectionId} in language: ${language}`, error);
            throw error;
        }
    }
    async fetchCollectionTranslations(collectionId) {
        try {
            const data = await this.tmdbClient.collectionTranslations({
                id: collectionId,
            });
            this.logger.debug(`Fetched collection translations for ID: ${collectionId}`);
            return { translations: data.translations || [] };
        }
        catch (error) {
            this.logger.error(`Failed to fetch collection translations for ID: ${collectionId}`, error);
            throw error;
        }
    }
    async fetchCollectionImages(collectionId) {
        try {
            const data = await this.tmdbClient.collectionImages({
                id: collectionId,
            });
            this.logger.debug(`Fetched collection images for ID: ${collectionId}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch collection images for ID: ${collectionId}`, error);
            throw error;
        }
    }
    async fetchMultiLanguageCollectionData(collectionId, languages = ['en-US', 'ru-RU', 'uk-UK']) {
        try {
            this.logger.log(`Fetching multi-language collection data for ID: ${collectionId}`);
            const imagesPromise = this.fetchCollectionImages(collectionId);
            const translationsPromise = this.fetchCollectionTranslations(collectionId);
            const detailsPromises = languages.map(async (language) => {
                try {
                    const langCode = language.split('-')[0];
                    const details = await this.fetchCollectionDetails(collectionId, langCode);
                    return { language, details };
                }
                catch (error) {
                    this.logger.error(`Failed to fetch collection details for ID: ${collectionId} in language: ${language}`, error);
                    if (language !== 'en-US') {
                        try {
                            const englishDetails = await this.fetchCollectionDetails(collectionId, 'en');
                            return { language, details: englishDetails };
                        }
                        catch (englishError) {
                            this.logger.error('Failed to fetch English collection details as fallback:', englishError);
                            return { language, details: null };
                        }
                    }
                    return { language, details: null };
                }
            });
            const [images, translations, ...detailsResults] = await Promise.all([
                imagesPromise,
                translationsPromise,
                ...detailsPromises,
            ]);
            const details = {};
            detailsResults.forEach((result) => {
                if (result.details) {
                    details[result.language] = result.details;
                }
            });
            this.logger.log(`Successfully fetched multi-language collection data for ID: ${collectionId}`);
            return {
                details,
                translations,
                images,
            };
        }
        catch (error) {
            this.logger.error(`Failed to fetch multi-language collection data for ID: ${collectionId}`, error);
            throw error;
        }
    }
};
exports.TMDBCollectionsService = TMDBCollectionsService;
exports.TMDBCollectionsService = TMDBCollectionsService = TMDBCollectionsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBCollectionsService);
//# sourceMappingURL=tmdb-collections.service.js.map