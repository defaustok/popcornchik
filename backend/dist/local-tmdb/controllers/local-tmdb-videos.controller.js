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
exports.LocalTmdbVideosController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_videos_service_1 = require("../services/local-tmdb-videos.service");
let LocalTmdbVideosController = class LocalTmdbVideosController {
    videosService;
    constructor(videosService) {
        this.videosService = videosService;
    }
    async getMovieVideos(movieId, language) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const videos = await this.videosService.getMovieVideos(movieIdNum, language);
        if (!videos) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return videos;
    }
    async getTvVideos(tvId, language) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const videos = await this.videosService.getTvVideos(tvIdNum, language);
        if (!videos) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return videos;
    }
};
exports.LocalTmdbVideosController = LocalTmdbVideosController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/videos'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie videos',
        description: 'Retrieve video content (trailers, teasers, clips) for a specific movie by its ID.',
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
        description: 'Language code for localized content (e.g., "en-US", "fr-FR", "uk-UA", "uk-UK")',
        required: false,
        type: 'string',
        example: 'en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Movie videos retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string', example: '5c9294240e0a267cd516835f' },
                            iso_639_1: { type: 'string', example: 'en' },
                            iso_3166_1: { type: 'string', example: 'US' },
                            name: { type: 'string', example: 'Trailer' },
                            key: { type: 'string', example: 'BdJKm16K6qY' },
                            site: { type: 'string', example: 'YouTube' },
                            size: { type: 'number', example: 1080 },
                            type: { type: 'string', example: 'Trailer' },
                            official: { type: 'boolean', example: true },
                            published_at: { type: 'string', example: '1999-10-15T00:00:00.000Z' },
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
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbVideosController.prototype, "getMovieVideos", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/videos'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show videos',
        description: 'Retrieve video content (trailers, teasers, clips) for a specific TV show by its ID.',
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
        description: 'Language code for localized content (e.g., "en-US", "fr-FR", "uk-UA", "uk-UK")',
        required: false,
        type: 'string',
        example: 'en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'TV show videos retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string', example: '5c9294240e0a267cd5168360' },
                            iso_639_1: { type: 'string', example: 'en' },
                            iso_3166_1: { type: 'string', example: 'US' },
                            name: { type: 'string', example: 'Season 1 Trailer' },
                            key: { type: 'string', example: 'B5k0lA2z7kY' },
                            site: { type: 'string', example: 'YouTube' },
                            size: { type: 'number', example: 1080 },
                            type: { type: 'string', example: 'Trailer' },
                            official: { type: 'boolean', example: true },
                            published_at: { type: 'string', example: '2011-04-17T00:00:00.000Z' },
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
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbVideosController.prototype, "getTvVideos", null);
exports.LocalTmdbVideosController = LocalTmdbVideosController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Videos'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_videos_service_1.LocalTmdbVideosService])
], LocalTmdbVideosController);
//# sourceMappingURL=local-tmdb-videos.controller.js.map