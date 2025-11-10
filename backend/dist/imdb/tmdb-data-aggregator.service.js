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
var TMDBDataAggregatorService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBDataAggregatorService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../db/prisma.service");
const tmdb_details_service_1 = require("./services/tmdb-details.service");
const tmdb_credits_service_1 = require("./services/tmdb-credits.service");
const tmdb_images_service_1 = require("./services/tmdb-images.service");
const tmdb_keywords_service_1 = require("./services/tmdb-keywords.service");
const tmdb_videos_service_1 = require("./services/tmdb-videos.service");
const tmdb_translations_service_1 = require("./services/tmdb-translations.service");
const tmdb_reviews_service_1 = require("./services/tmdb-reviews.service");
const tmdb_recommendations_service_1 = require("./services/tmdb-recommendations.service");
const tmdb_alternative_titles_service_1 = require("./services/tmdb-alternative-titles.service");
const tmdb_external_ids_service_1 = require("./services/tmdb-external-ids.service");
const tmdb_watch_providers_service_1 = require("./services/tmdb-watch-providers.service");
const tmdb_collections_service_1 = require("./services/tmdb-collections.service");
const tmdb_storage_service_1 = require("./services/tmdb-storage.service");
let TMDBDataAggregatorService = TMDBDataAggregatorService_1 = class TMDBDataAggregatorService {
    detailsService;
    creditsService;
    imagesService;
    keywordsService;
    videosService;
    translationsService;
    reviewsService;
    recommendationsService;
    alternativeTitlesService;
    externalIdsService;
    watchProvidersService;
    collectionsService;
    storageService;
    prisma;
    logger = new common_1.Logger(TMDBDataAggregatorService_1.name);
    languages = ['ru-RU', 'uk-UK', 'en-US'];
    constructor(detailsService, creditsService, imagesService, keywordsService, videosService, translationsService, reviewsService, recommendationsService, alternativeTitlesService, externalIdsService, watchProvidersService, collectionsService, storageService, prisma) {
        this.detailsService = detailsService;
        this.creditsService = creditsService;
        this.imagesService = imagesService;
        this.keywordsService = keywordsService;
        this.videosService = videosService;
        this.translationsService = translationsService;
        this.reviewsService = reviewsService;
        this.recommendationsService = recommendationsService;
        this.alternativeTitlesService = alternativeTitlesService;
        this.externalIdsService = externalIdsService;
        this.watchProvidersService = watchProvidersService;
        this.collectionsService = collectionsService;
        this.storageService = storageService;
        this.prisma = prisma;
    }
    async fetchCompleteData(tmdbId, mediaType) {
        this.logger.log(`Fetching complete TMDB data for ${mediaType} ID: ${tmdbId}`);
        try {
            const videosPromises = this.languages.map(async (language) => {
                try {
                    const langCode = language.split('-')[0];
                    const videos = await this.videosService.fetchVideos(tmdbId, mediaType, langCode);
                    return { language, videos };
                }
                catch (error) {
                    this.logger.error(`Failed to fetch videos for ${mediaType} ID: ${tmdbId} in language ${language}:`, error);
                    if (language !== 'en-US') {
                        try {
                            const englishVideos = await this.videosService.fetchVideos(tmdbId, mediaType, 'en');
                            return { language, videos: englishVideos };
                        }
                        catch (englishError) {
                            this.logger.error('Failed to fetch English videos as fallback:', englishError);
                            return { language, videos: { results: [] } };
                        }
                    }
                    return { language, videos: { results: [] } };
                }
            });
            const videosByLanguage = await Promise.all(videosPromises);
            const allVideos = new Map();
            videosByLanguage.forEach(({ language, videos }) => {
                if (videos.results) {
                    videos.results.forEach(video => {
                        if (!allVideos.has(video.key) || language === 'en-US') {
                            allVideos.set(video.key, video);
                        }
                    });
                }
            });
            const combinedVideos = {
                results: Array.from(allVideos.values()),
                id: tmdbId
            };
            const [details, credits, alternativeTitles, externalIds, images, keywords, recommendations, reviews, similar, translations, watchProviders,] = await Promise.all([
                this.detailsService.fetchMultiLanguageDetails(tmdbId, mediaType),
                this.creditsService.fetchMultiLanguageCredits(tmdbId, mediaType),
                this.alternativeTitlesService.fetchAlternativeTitles(tmdbId, mediaType),
                this.externalIdsService.fetchExternalIds(tmdbId, mediaType),
                this.imagesService.fetchImages(tmdbId, mediaType),
                this.keywordsService.fetchKeywords(tmdbId, mediaType),
                this.recommendationsService.fetchRecommendations(tmdbId, mediaType),
                this.reviewsService.fetchReviews(tmdbId, mediaType),
                this.recommendationsService.fetchSimilar(tmdbId, mediaType),
                this.translationsService.fetchTranslations(tmdbId, mediaType),
                this.watchProvidersService.fetchWatchProviders(tmdbId, mediaType),
            ]);
            let completeData;
            if (mediaType === 'movie') {
                completeData = {
                    details: details,
                    credits,
                    alternative_titles: alternativeTitles,
                    external_ids: externalIds,
                    images,
                    keywords,
                    recommendations,
                    reviews,
                    similar,
                    translations,
                    videos: combinedVideos,
                    watch_providers: watchProviders,
                };
            }
            else {
                completeData = {
                    details: details,
                    credits,
                    alternative_titles: alternativeTitles,
                    external_ids: externalIds,
                    images,
                    keywords,
                    recommendations,
                    reviews,
                    similar,
                    translations,
                    videos: combinedVideos,
                    watch_providers: watchProviders,
                };
            }
            await this.storageService.storeCompleteData(tmdbId, mediaType, completeData);
            if (mediaType === 'movie' && completeData.details) {
                await this.handleCollectionData(completeData.details);
            }
            this.logger.log(`Successfully fetched and stored complete TMDB data for ${mediaType} ID: ${tmdbId}`);
            return completeData;
        }
        catch (error) {
            this.logger.error(`Failed to fetch complete data for ${mediaType} ID: ${tmdbId}`, error);
            throw error;
        }
    }
    async checkCompleteData(tmdbId, mediaType) {
        try {
            const translations = await this.storageService.checkTranslationsExist(tmdbId, mediaType, this.languages);
            const hasBasicData = await this.storageService.checkBasicDataExists(tmdbId, mediaType);
            return translations && hasBasicData;
        }
        catch (error) {
            this.logger.error(`Failed to check complete data for ${mediaType} ID: ${tmdbId}`, error);
            return false;
        }
    }
    async getLanguageData(tmdbId, mediaType, language) {
        return this.storageService.getLanguageData(tmdbId, mediaType, language);
    }
    async getStoredData(tmdbId, mediaType) {
        return this.storageService.getStoredData(tmdbId, mediaType);
    }
    async fetchAndStoreCollectionData(collectionId, language = 'en') {
        try {
            this.logger.log(`Fetching complete collection data for collection ID: ${collectionId}`);
            const collectionData = await this.collectionsService.fetchMultiLanguageCollectionData(collectionId, this.languages);
            await this.prisma.$transaction(async (tx) => {
                const completeCollectionData = {
                    ...collectionData,
                    images: {
                        posters: collectionData.images.posters || [],
                        backdrops: collectionData.images.backdrops || []
                    }
                };
                await this.storageService.storeCollection(tx, collectionId, completeCollectionData, language);
            });
            this.logger.log(`Successfully fetched and stored collection data for collection ID: ${collectionId}`);
        }
        catch (error) {
            this.logger.error(`Failed to fetch collection data for collection ID: ${collectionId}`, error);
            throw error;
        }
    }
    async handleCollectionData(details) {
        try {
            const processedCollectionIds = new Set();
            const languages = Object.keys(details);
            for (const language of languages) {
                const detail = details[language];
                if (detail && 'belongs_to_collection' in detail && detail.belongs_to_collection) {
                    const collection = detail.belongs_to_collection;
                    if (processedCollectionIds.has(collection.id)) {
                        continue;
                    }
                    this.logger.log(`Found collection data for collection ID: ${collection.id} (language: ${language})`);
                    processedCollectionIds.add(collection.id);
                    await this.fetchAndStoreCollectionData(collection.id, language);
                }
            }
            if (processedCollectionIds.size > 0) {
                this.logger.log(`Processed ${processedCollectionIds.size} unique collection(s) for this video`);
            }
        }
        catch (error) {
            this.logger.error('Failed to handle collection data', error);
        }
    }
};
exports.TMDBDataAggregatorService = TMDBDataAggregatorService;
exports.TMDBDataAggregatorService = TMDBDataAggregatorService = TMDBDataAggregatorService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tmdb_details_service_1.TMDBDetailsService,
        tmdb_credits_service_1.TMDBCreditsService,
        tmdb_images_service_1.TMDBImagesService,
        tmdb_keywords_service_1.TMDBKeywordsService,
        tmdb_videos_service_1.TMDBVideosService,
        tmdb_translations_service_1.TMDBTranslationsService,
        tmdb_reviews_service_1.TMDBReviewsService,
        tmdb_recommendations_service_1.TMDBRecommendationsService,
        tmdb_alternative_titles_service_1.TMDBAlternativeTitlesService,
        tmdb_external_ids_service_1.TMDBExternalIdsService,
        tmdb_watch_providers_service_1.TMDBWatchProvidersService,
        tmdb_collections_service_1.TMDBCollectionsService,
        tmdb_storage_service_1.TMDBStorageService,
        prisma_service_1.PrismaService])
], TMDBDataAggregatorService);
//# sourceMappingURL=tmdb-data-aggregator.service.js.map