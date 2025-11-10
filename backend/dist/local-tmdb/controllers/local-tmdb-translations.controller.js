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
exports.LocalTmdbTranslationsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_translations_service_1 = require("../services/local-tmdb-translations.service");
let LocalTmdbTranslationsController = class LocalTmdbTranslationsController {
    translationsService;
    constructor(translationsService) {
        this.translationsService = translationsService;
    }
    async getMovieTranslations(movieId) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const translations = await this.translationsService.getMovieTranslations(movieIdNum);
        if (!translations) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return translations;
    }
    async getTvTranslations(tvId) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const translations = await this.translationsService.getTvTranslations(tvIdNum);
        if (!translations) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return translations;
    }
};
exports.LocalTmdbTranslationsController = LocalTmdbTranslationsController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/translations'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie translations',
        description: 'Retrieve translations for a specific movie by its ID, including titles, overviews, and taglines in different languages.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'movie_id',
        description: 'The ID of the movie',
        required: true,
        type: 'integer',
        example: 550,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Movie translations retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 550 },
                translations: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            iso_3166_1: { type: 'string', example: 'US' },
                            iso_639_1: { type: 'string', example: 'en' },
                            name: { type: 'string', example: 'United States' },
                            english_name: { type: 'string', example: 'United States' },
                            data: {
                                type: 'object',
                                properties: {
                                    title: { type: 'string', example: 'Fight Club' },
                                    overview: { type: 'string', example: 'A ticking-time-bomb insomniac...' },
                                    homepage: { type: 'string', example: 'http://www.foxmovies.com/movies/fight-club' },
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
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbTranslationsController.prototype, "getMovieTranslations", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/translations'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show translations',
        description: 'Retrieve translations for a specific TV show by its ID, including titles, overviews, and taglines in different languages.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'tv_id',
        description: 'The ID of the TV show',
        required: true,
        type: 'integer',
        example: 1399,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'TV show translations retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1399 },
                translations: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            iso_3166_1: { type: 'string', example: 'US' },
                            iso_639_1: { type: 'string', example: 'en' },
                            name: { type: 'string', example: 'United States' },
                            english_name: { type: 'string', example: 'United States' },
                            data: {
                                type: 'object',
                                properties: {
                                    name: { type: 'string', example: 'Game of Thrones' },
                                    overview: { type: 'string', example: 'Seven noble families fight for control...' },
                                    homepage: { type: 'string', example: 'http://www.hbo.com/game-of-thrones' },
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
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbTranslationsController.prototype, "getTvTranslations", null);
exports.LocalTmdbTranslationsController = LocalTmdbTranslationsController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Translations'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_translations_service_1.LocalTmdbTranslationsService])
], LocalTmdbTranslationsController);
//# sourceMappingURL=local-tmdb-translations.controller.js.map