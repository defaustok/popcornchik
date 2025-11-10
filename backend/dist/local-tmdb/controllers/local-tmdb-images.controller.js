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
exports.LocalTmdbImagesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_images_service_1 = require("../services/local-tmdb-images.service");
let LocalTmdbImagesController = class LocalTmdbImagesController {
    imagesService;
    constructor(imagesService) {
        this.imagesService = imagesService;
    }
    async getMovieImages(movieId, language, includeImageLanguage) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const images = await this.imagesService.getMovieImages(movieIdNum, language, includeImageLanguage);
        if (!images) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return images;
    }
    async getTvImages(tvId, language, includeImageLanguage) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const images = await this.imagesService.getTvImages(tvIdNum, language, includeImageLanguage);
        if (!images) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return images;
    }
};
exports.LocalTmdbImagesController = LocalTmdbImagesController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/images'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie images',
        description: 'Retrieve images (posters, backdrops, logos) for a specific movie by its ID.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'movie_id',
        description: 'The ID of the movie',
        required: true,
        type: 'integer',
        example: 550,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language code for localized content (e.g., "en-US", "fr-FR")',
        required: false,
        type: 'string',
        example: 'en-US',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'include_image_language',
        description: 'Comma-separated list of ISO 639-1 language codes to include (e.g., "en,fr,es")',
        required: false,
        type: 'string',
        example: 'en,fr',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Movie images retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                backdrops: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            aspect_ratio: { type: 'number', example: 1.778 },
                            file_path: { type: 'string', example: '/8uO0gUM8aNqXLs1Bbh2IqlfA8yA.jpg' },
                            height: { type: 'number', example: 1080 },
                            width: { type: 'number', example: 1920 },
                            iso_639_1: { type: 'string', example: 'en' },
                            vote_average: { type: 'number', example: 5.8 },
                            vote_count: { type: 'number', example: 12 },
                        },
                    },
                },
                posters: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            aspect_ratio: { type: 'number', example: 0.667 },
                            file_path: { type: 'string', example: '/pB8BM7pdSp6B6Ih7H8yxB0dGG4b.jpg' },
                            height: { type: 'number', example: 1500 },
                            width: { type: 'number', example: 1000 },
                            iso_639_1: { type: 'string', example: 'en' },
                            vote_average: { type: 'number', example: 6.2 },
                            vote_count: { type: 'number', example: 45 },
                        },
                    },
                },
                logos: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            aspect_ratio: { type: 'number', example: 3.2 },
                            file_path: { type: 'string', example: '/8uO0gUM8aNqXLs1Bbh2IqlfA8yA.png' },
                            height: { type: 'number', example: 200 },
                            width: { type: 'number', example: 640 },
                            iso_639_1: { type: 'string', example: 'en' },
                            vote_average: { type: 'number', example: 5.5 },
                            vote_count: { type: 'number', example: 8 },
                        },
                    },
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Movie not found',
        schema: {
            type: 'object',
            properties: {
                status_code: { type: 'number', example: 404 },
                status_message: { type: 'string', example: 'Movie not found' },
            },
        },
    }),
    __param(0, (0, common_1.Param)('movie_id')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Query)('include_image_language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbImagesController.prototype, "getMovieImages", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/images'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show images',
        description: 'Retrieve images (posters, backdrops, logos) for a specific TV show by its ID.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'tv_id',
        description: 'The ID of the TV show',
        required: true,
        type: 'integer',
        example: 1399,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language code for localized content (e.g., "en-US", "fr-FR")',
        required: false,
        type: 'string',
        example: 'en-US',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'include_image_language',
        description: 'Comma-separated list of ISO 639-1 language codes to include (e.g., "en,fr,es")',
        required: false,
        type: 'string',
        example: 'en,fr',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'TV show images retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                backdrops: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            aspect_ratio: { type: 'number', example: 1.778 },
                            file_path: { type: 'string', example: '/9O7gL5TRlN5N4k2F6lY9hN2Z7kL.jpg' },
                            height: { type: 'number', example: 1080 },
                            width: { type: 'number', example: 1920 },
                            iso_639_1: { type: 'string', example: 'en' },
                            vote_average: { type: 'number', example: 6.1 },
                            vote_count: { type: 'number', example: 18 },
                        },
                    },
                },
                posters: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            aspect_ratio: { type: 'number', example: 0.667 },
                            file_path: { type: 'string', example: '/u3bZgnRh9zZGlIPHYhI0iCrV3k7.jpg' },
                            height: { type: 'number', example: 1500 },
                            width: { type: 'number', example: 1000 },
                            iso_639_1: { type: 'string', example: 'en' },
                            vote_average: { type: 'number', example: 7.8 },
                            vote_count: { type: 'number', example: 67 },
                        },
                    },
                },
                logos: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            aspect_ratio: { type: 'number', example: 3.2 },
                            file_path: { type: 'string', example: '/9O7gL5TRlN5N4k2F6lY9hN2Z7kL.png' },
                            height: { type: 'number', example: 200 },
                            width: { type: 'number', example: 640 },
                            iso_639_1: { type: 'string', example: 'en' },
                            vote_average: { type: 'number', example: 6.2 },
                            vote_count: { type: 'number', example: 12 },
                        },
                    },
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'TV show not found',
        schema: {
            type: 'object',
            properties: {
                status_code: { type: 'number', example: 404 },
                status_message: { type: 'string', example: 'TV show not found' },
            },
        },
    }),
    __param(0, (0, common_1.Param)('tv_id')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Query)('include_image_language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbImagesController.prototype, "getTvImages", null);
exports.LocalTmdbImagesController = LocalTmdbImagesController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Images'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_images_service_1.LocalTmdbImagesService])
], LocalTmdbImagesController);
//# sourceMappingURL=local-tmdb-images.controller.js.map