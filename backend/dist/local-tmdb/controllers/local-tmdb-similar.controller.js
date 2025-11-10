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
exports.LocalTmdbSimilarController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_similar_service_1 = require("../services/local-tmdb-similar.service");
let LocalTmdbSimilarController = class LocalTmdbSimilarController {
    similarService;
    constructor(similarService) {
        this.similarService = similarService;
    }
    async getSimilarMovies(movieId, language, page, region) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const similar = await this.similarService.getSimilarMovies(movieIdNum, pageNum, language, region);
        if (!similar) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return similar;
    }
    async getSimilarTvShows(tvId, language, page, region) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const similar = await this.similarService.getSimilarTvShows(tvIdNum, pageNum, language, region);
        if (!similar) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return similar;
    }
};
exports.LocalTmdbSimilarController = LocalTmdbSimilarController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/similar'),
    (0, swagger_1.ApiOperation)({
        summary: 'Similar Movies',
        description: 'Get a list of movies similar to a specific movie by its ID.',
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
        description: 'Language code for localized content (e.g., en-US, fr-FR)',
        required: false,
        type: 'string',
        example: 'en-US',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        description: 'Page number for pagination (minimum: 1)',
        required: false,
        type: 'integer',
        example: 1,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'region',
        description: 'ISO-3166-1 code for regional filtering',
        required: false,
        type: 'string',
        example: 'US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Similar movies retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            adult: { type: 'boolean', example: false },
                            backdrop_path: { type: 'string', nullable: true, example: '/example.jpg' },
                            genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
                            id: { type: 'number', example: 64688 },
                            original_language: { type: 'string', example: 'en' },
                            original_title: { type: 'string', example: 'The Game' },
                            overview: { type: 'string', example: 'In honor of his birthday...' },
                            popularity: { type: 'number', example: 42.5 },
                            poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
                            release_date: { type: 'string', example: '1997-09-12' },
                            title: { type: 'string', example: 'The Game' },
                            video: { type: 'boolean', example: false },
                            vote_average: { type: 'number', example: 7.6 },
                            vote_count: { type: 'number', example: 23456 },
                        },
                    },
                },
                total_pages: { type: 'number', example: 10 },
                total_results: { type: 'number', example: 200 },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid page parameter',
        schema: {
            type: 'object',
            properties: {
                status_code: { type: 'number', example: 400 },
                status_message: { type: 'string', example: 'Invalid page parameter' },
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
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('region')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbSimilarController.prototype, "getSimilarMovies", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/similar'),
    (0, swagger_1.ApiOperation)({
        summary: 'Similar TV Shows',
        description: 'Get a list of TV shows similar to a specific TV show by its ID.',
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
        description: 'Language code for localized content (e.g., en-US, fr-FR)',
        required: false,
        type: 'string',
        example: 'en-US',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        description: 'Page number for pagination (minimum: 1)',
        required: false,
        type: 'integer',
        example: 1,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'region',
        description: 'ISO-3166-1 code for regional filtering',
        required: false,
        type: 'string',
        example: 'US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Similar TV shows retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            adult: { type: 'boolean', example: false },
                            backdrop_path: { type: 'string', nullable: true, example: '/example.jpg' },
                            genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
                            id: { type: 'number', example: 1396 },
                            origin_country: { type: 'array', items: { type: 'string' }, example: ['US'] },
                            original_language: { type: 'string', example: 'en' },
                            original_name: { type: 'string', example: 'Breaking Bad' },
                            overview: { type: 'string', example: 'When Walter White...' },
                            popularity: { type: 'number', example: 42.5 },
                            poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
                            first_air_date: { type: 'string', example: '2008-01-20' },
                            name: { type: 'string', example: 'Breaking Bad' },
                            vote_average: { type: 'number', example: 9.3 },
                            vote_count: { type: 'number', example: 23456 },
                        },
                    },
                },
                total_pages: { type: 'number', example: 10 },
                total_results: { type: 'number', example: 200 },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid page parameter',
        schema: {
            type: 'object',
            properties: {
                status_code: { type: 'number', example: 400 },
                status_message: { type: 'string', example: 'Invalid page parameter' },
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
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('region')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbSimilarController.prototype, "getSimilarTvShows", null);
exports.LocalTmdbSimilarController = LocalTmdbSimilarController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Similar'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_similar_service_1.LocalTmdbSimilarService])
], LocalTmdbSimilarController);
//# sourceMappingURL=local-tmdb-similar.controller.js.map