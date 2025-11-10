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
exports.LocalTmdbAlternativeTitlesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_alternative_titles_service_1 = require("../services/local-tmdb-alternative-titles.service");
let LocalTmdbAlternativeTitlesController = class LocalTmdbAlternativeTitlesController {
    alternativeTitlesService;
    constructor(alternativeTitlesService) {
        this.alternativeTitlesService = alternativeTitlesService;
    }
    async getMovieAlternativeTitles(movieId, country) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const titles = await this.alternativeTitlesService.getMovieAlternativeTitles(movieIdNum, country);
        if (!titles) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return titles;
    }
    async getTvAlternativeTitles(tvId, country) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const titles = await this.alternativeTitlesService.getTvAlternativeTitles(tvIdNum, country);
        if (!titles) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return titles;
    }
};
exports.LocalTmdbAlternativeTitlesController = LocalTmdbAlternativeTitlesController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/alternative_titles'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie alternative titles',
        description: 'Retrieve alternative titles for a specific movie by its ID, optionally filtered by country.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'movie_id',
        description: 'The ID of the movie',
        required: true,
        type: 'integer',
        example: 550,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'country',
        description: 'ISO 3166-1 country code to filter titles (e.g., "US", "GB", "FR")',
        required: false,
        type: 'string',
        example: 'US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Movie alternative titles retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 550 },
                titles: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            iso_3166_1: { type: 'string', example: 'US' },
                            title: { type: 'string', example: 'Fight Club' },
                            type: { type: 'string', example: '' },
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
    __param(1, (0, common_1.Query)('country')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAlternativeTitlesController.prototype, "getMovieAlternativeTitles", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/alternative_titles'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show alternative titles',
        description: 'Retrieve alternative titles for a specific TV show by its ID, optionally filtered by country.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'tv_id',
        description: 'The ID of the TV show',
        required: true,
        type: 'integer',
        example: 1399,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'country',
        description: 'ISO 3166-1 country code to filter titles (e.g., "US", "GB", "FR")',
        required: false,
        type: 'string',
        example: 'US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'TV show alternative titles retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1399 },
                titles: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            iso_3166_1: { type: 'string', example: 'US' },
                            title: { type: 'string', example: 'Game of Thrones' },
                            type: { type: 'string', example: '' },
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
    __param(1, (0, common_1.Query)('country')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAlternativeTitlesController.prototype, "getTvAlternativeTitles", null);
exports.LocalTmdbAlternativeTitlesController = LocalTmdbAlternativeTitlesController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Alternative Titles'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_alternative_titles_service_1.LocalTmdbAlternativeTitlesService])
], LocalTmdbAlternativeTitlesController);
//# sourceMappingURL=local-tmdb-alternative-titles.controller.js.map