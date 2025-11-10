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
exports.LocalTmdbWatchProvidersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_watch_providers_service_1 = require("../services/local-tmdb-watch-providers.service");
let LocalTmdbWatchProvidersController = class LocalTmdbWatchProvidersController {
    watchProvidersService;
    constructor(watchProvidersService) {
        this.watchProvidersService = watchProvidersService;
    }
    async getMovieWatchProviders(movieId) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const watchProviders = await this.watchProvidersService.getMovieWatchProviders(movieIdNum);
        if (!watchProviders) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return watchProviders;
    }
    async getTvWatchProviders(tvId) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const watchProviders = await this.watchProvidersService.getTvWatchProviders(tvIdNum);
        if (!watchProviders) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return watchProviders;
    }
};
exports.LocalTmdbWatchProvidersController = LocalTmdbWatchProvidersController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/watch/providers'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie watch providers',
        description: 'Retrieve available watch providers (streaming services) for a specific movie by its ID.',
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
        description: 'Movie watch providers retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 550 },
                results: {
                    type: 'object',
                    additionalProperties: {
                        type: 'object',
                        properties: {
                            link: { type: 'string', example: 'https://example.com/movie/550' },
                            flatrate: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        display_priority: { type: 'number', example: 8 },
                                        logo_path: { type: 'string', example: '/example.png' },
                                        provider_id: { type: 'number', example: 8 },
                                        provider_name: { type: 'string', example: 'Netflix' },
                                    },
                                },
                            },
                            rent: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        display_priority: { type: 'number', example: 2 },
                                        logo_path: { type: 'string', example: '/example.png' },
                                        provider_id: { type: 'number', example: 2 },
                                        provider_name: { type: 'string', example: 'Apple TV' },
                                    },
                                },
                            },
                            buy: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        display_priority: { type: 'number', example: 2 },
                                        logo_path: { type: 'string', example: '/example.png' },
                                        provider_id: { type: 'number', example: 2 },
                                        provider_name: { type: 'string', example: 'Apple TV' },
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
], LocalTmdbWatchProvidersController.prototype, "getMovieWatchProviders", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/watch/providers'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show watch providers',
        description: 'Retrieve available watch providers (streaming services) for a specific TV show by its ID.',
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
        description: 'TV show watch providers retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1399 },
                results: {
                    type: 'object',
                    additionalProperties: {
                        type: 'object',
                        properties: {
                            link: { type: 'string', example: 'https://example.com/tv/1399' },
                            flatrate: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        display_priority: { type: 'number', example: 8 },
                                        logo_path: { type: 'string', example: '/example.png' },
                                        provider_id: { type: 'number', example: 8 },
                                        provider_name: { type: 'string', example: 'HBO Max' },
                                    },
                                },
                            },
                            rent: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        display_priority: { type: 'number', example: 2 },
                                        logo_path: { type: 'string', example: '/example.png' },
                                        provider_id: { type: 'number', example: 2 },
                                        provider_name: { type: 'string', example: 'Apple TV' },
                                    },
                                },
                            },
                            buy: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        display_priority: { type: 'number', example: 2 },
                                        logo_path: { type: 'string', example: '/example.png' },
                                        provider_id: { type: 'number', example: 2 },
                                        provider_name: { type: 'string', example: 'Apple TV' },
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
], LocalTmdbWatchProvidersController.prototype, "getTvWatchProviders", null);
exports.LocalTmdbWatchProvidersController = LocalTmdbWatchProvidersController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Watch Providers'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_watch_providers_service_1.LocalTmdbWatchProvidersService])
], LocalTmdbWatchProvidersController);
//# sourceMappingURL=local-tmdb-watch-providers.controller.js.map