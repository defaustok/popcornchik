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
exports.LocalTmdbReleaseDatesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_release_dates_service_1 = require("../services/local-tmdb-release-dates.service");
let LocalTmdbReleaseDatesController = class LocalTmdbReleaseDatesController {
    releaseDatesService;
    constructor(releaseDatesService) {
        this.releaseDatesService = releaseDatesService;
    }
    async getMovieReleaseDates(movieId) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const releaseDates = await this.releaseDatesService.getMovieReleaseDates(movieIdNum);
        if (!releaseDates) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return releaseDates;
    }
    async getTvReleaseDates(tvId) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const releaseDates = await this.releaseDatesService.getTvReleaseDates(tvIdNum);
        if (!releaseDates) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return releaseDates;
    }
};
exports.LocalTmdbReleaseDatesController = LocalTmdbReleaseDatesController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/release_dates'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie release dates',
        description: 'Retrieve release date information for a specific movie by its ID.',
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
        description: 'Movie release dates retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 550 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            iso_3166_1: { type: 'string', example: 'US' },
                            release_dates: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        certification: { type: 'string', example: 'R' },
                                        iso_639_1: { type: 'string', example: 'en' },
                                        release_date: { type: 'string', format: 'date', example: '1999-10-15' },
                                        type: { type: 'number', example: 3 },
                                        note: { type: 'string', example: '' },
                                    },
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
], LocalTmdbReleaseDatesController.prototype, "getMovieReleaseDates", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/release_dates'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show release dates',
        description: 'Retrieve release date information for a specific TV show by its ID.',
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
        description: 'TV show release dates retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1399 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            iso_3166_1: { type: 'string', example: 'US' },
                            release_dates: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        certification: { type: 'string', example: 'TV-MA' },
                                        iso_639_1: { type: 'string', example: 'en' },
                                        release_date: { type: 'string', format: 'date', example: '2011-04-17' },
                                        type: { type: 'number', example: 4 },
                                        note: { type: 'string', example: '' },
                                    },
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
], LocalTmdbReleaseDatesController.prototype, "getTvReleaseDates", null);
exports.LocalTmdbReleaseDatesController = LocalTmdbReleaseDatesController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Release Dates'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_release_dates_service_1.LocalTmdbReleaseDatesService])
], LocalTmdbReleaseDatesController);
//# sourceMappingURL=local-tmdb-release-dates.controller.js.map