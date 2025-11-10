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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalTmdbCollectionController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_collection_service_1 = require("../services/local-tmdb-collection.service");
let LocalTmdbCollectionController = class LocalTmdbCollectionController {
    collectionService;
    constructor(collectionService) {
        this.collectionService = collectionService;
    }
    async getCollectionDetails(collectionId, language = 'en-US') {
        const collection = await this.collectionService.getCollectionDetails(collectionId, language);
        if (!collection) {
            throw new common_1.NotFoundException({
                status_code: 34,
                status_message: 'The resource you requested could not be found.',
                success: false,
            });
        }
        return collection;
    }
    async getCollectionImages(collectionId) {
        const images = await this.collectionService.getCollectionImages(collectionId);
        if (!images) {
            throw new common_1.NotFoundException({
                status_code: 34,
                status_message: 'The resource you requested could not be found.',
                success: false,
            });
        }
        return images;
    }
    async getCollectionTranslations(collectionId) {
        const translations = await this.collectionService.getCollectionTranslations(collectionId);
        if (!translations) {
            throw new common_1.NotFoundException({
                status_code: 34,
                status_message: 'The resource you requested could not be found.',
                success: false,
            });
        }
        return translations;
    }
};
exports.LocalTmdbCollectionController = LocalTmdbCollectionController;
__decorate([
    (0, common_1.Get)(':collection_id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get collection details',
        description: 'Query collection details by ID.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'collection_id',
        description: 'The collection ID',
        example: 1
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language in ISO 639-1 format',
        required: false,
        example: 'en-US'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Collection details retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1 },
                name: { type: 'string', example: 'Star Wars Collection' },
                overview: { type: 'string', example: 'An epic space opera franchise...' },
                poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
                backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
                parts: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            adult: { type: 'boolean', example: false },
                            backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
                            genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
                            id: { type: 'number', example: 671 },
                            original_language: { type: 'string', example: 'en' },
                            original_title: { type: 'string', example: 'Star Wars' },
                            overview: { type: 'string', example: 'A movie overview...' },
                            popularity: { type: 'number', example: 45.67 },
                            poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
                            release_date: { type: 'string', example: '2023-01-01' },
                            title: { type: 'string', example: 'Star Wars' },
                            video: { type: 'boolean', example: false },
                            vote_average: { type: 'number', example: 7.5 },
                            vote_count: { type: 'number', example: 1000 },
                        },
                    },
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Collection not found',
        schema: {
            type: 'object',
            properties: {
                status_code: { type: 'number', example: 34 },
                status_message: { type: 'string', example: 'The resource you requested could not be found.' },
                success: { type: 'boolean', example: false },
            },
        },
    }),
    __param(0, (0, common_1.Param)('collection_id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbCollectionController.prototype, "getCollectionDetails", null);
__decorate([
    (0, common_1.Get)(':collection_id/images'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get collection images',
        description: 'Get the images for a collection by ID.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'collection_id',
        description: 'The collection ID',
        example: 1
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Collection images retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1 },
                backdrops: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            aspect_ratio: { type: 'number', example: 1.78 },
                            height: { type: 'number', example: 1080 },
                            iso_639_1: { type: 'string', example: 'en' },
                            file_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
                            vote_average: { type: 'number', example: 5.5 },
                            vote_count: { type: 'number', example: 10 },
                            width: { type: 'number', example: 1920 },
                        },
                    },
                },
                posters: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            aspect_ratio: { type: 'number', example: 0.67 },
                            height: { type: 'number', example: 2048 },
                            iso_639_1: { type: 'string', example: 'en' },
                            file_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
                            vote_average: { type: 'number', example: 5.5 },
                            vote_count: { type: 'number', example: 10 },
                            width: { type: 'number', example: 1365 },
                        },
                    },
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Collection not found',
        schema: {
            type: 'object',
            properties: {
                status_code: { type: 'number', example: 34 },
                status_message: { type: 'string', example: 'The resource you requested could not be found.' },
                success: { type: 'boolean', example: false },
            },
        },
    }),
    __param(0, (0, common_1.Param)('collection_id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LocalTmdbCollectionController.prototype, "getCollectionImages", null);
__decorate([
    (0, common_1.Get)(':collection_id/translations'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get collection translations',
        description: 'Get the translations for a collection by ID.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'collection_id',
        description: 'The collection ID',
        example: 1
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Collection translations retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1 },
                translations: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            iso_3166_1: { type: 'string', example: 'US' },
                            iso_639_1: { type: 'string', example: 'en' },
                            name: { type: 'string', example: 'Star Wars Collection' },
                            english_name: { type: 'string', example: 'English' },
                            data: {
                                type: 'object',
                                properties: {
                                    name: { type: 'string', example: 'Star Wars Collection' },
                                    overview: { type: 'string', example: 'An epic space opera franchise...' },
                                    homepage: { type: 'string', example: 'https://www.starwars.com' },
                                },
                            },
                        },
                    },
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Collection not found',
        schema: {
            type: 'object',
            properties: {
                status_code: { type: 'number', example: 34 },
                status_message: { type: 'string', example: 'The resource you requested could not be found.' },
                success: { type: 'boolean', example: false },
            },
        },
    }),
    __param(0, (0, common_1.Param)('collection_id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LocalTmdbCollectionController.prototype, "getCollectionTranslations", null);
exports.LocalTmdbCollectionController = LocalTmdbCollectionController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Collection'),
    (0, common_1.Controller)('local-tmdb/collection'),
    __metadata("design:paramtypes", [local_tmdb_collection_service_1.LocalTmdbCollectionService])
], LocalTmdbCollectionController);
//# sourceMappingURL=local-tmdb-collection.controller.js.map