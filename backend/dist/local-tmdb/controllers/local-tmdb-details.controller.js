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
exports.LocalTmdbDetailsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_details_service_1 = require("../services/local-tmdb-details.service");
let LocalTmdbDetailsController = class LocalTmdbDetailsController {
    detailsService;
    constructor(detailsService) {
        this.detailsService = detailsService;
    }
    async getMovieDetails(movieId, language, appendToResponse) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const effectiveLanguage = language || 'en-US';
        const details = await this.detailsService.getMovieDetails(movieIdNum, effectiveLanguage, appendToResponse);
        if (!details) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return details;
    }
    async getTvDetails(tvId, language, appendToResponse) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const effectiveLanguage = language || 'en-US';
        const details = await this.detailsService.getTvDetails(tvIdNum, effectiveLanguage, appendToResponse);
        if (!details) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return details;
    }
};
exports.LocalTmdbDetailsController = LocalTmdbDetailsController;
__decorate([
    (0, common_1.Get)('movie/:movie_id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie details',
        description: 'Retrieve detailed information about a specific movie by its ID. Supports language localization and additional data appending.',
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
        name: 'append_to_response',
        description: 'Comma-separated list of additional data to include (e.g., "credits,images,videos")',
        required: false,
        type: 'string',
        example: 'credits,images,videos',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Movie details retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 550 },
                title: { type: 'string', example: 'Fight Club' },
                overview: { type: 'string', example: 'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy...' },
                poster_path: { type: 'string', example: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg' },
                backdrop_path: { type: 'string', example: '/hZkgoQY3d3uIIad1M18AIgrNJT.jpg' },
                release_date: { type: 'string', format: 'date', example: '1999-10-15' },
                vote_average: { type: 'number', example: 8.4 },
                vote_count: { type: 'number', example: 23456 },
                genres: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number' },
                            name: { type: 'string' },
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
    __param(2, (0, common_1.Query)('append_to_response')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbDetailsController.prototype, "getMovieDetails", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show details',
        description: 'Retrieve detailed information about a specific TV show by its ID. Supports language localization and additional data appending.',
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
        name: 'append_to_response',
        description: 'Comma-separated list of additional data to include (e.g., "credits,images,videos")',
        required: false,
        type: 'string',
        example: 'credits,images,videos',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'TV show details retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1399 },
                name: { type: 'string', example: 'Game of Thrones' },
                overview: { type: 'string', example: 'Seven noble families fight for control of the mythical land of Westeros...' },
                poster_path: { type: 'string', example: '/u3bZgnRh9zalThPHzYTPF8CopbO.jpg' },
                backdrop_path: { type: 'string', example: '/suopoADq0k8MLXrCXVtr6JC4YYM.jpg' },
                first_air_date: { type: 'string', format: 'date', example: '2011-04-17' },
                vote_average: { type: 'number', example: 8.4 },
                vote_count: { type: 'number', example: 12345 },
                genres: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number' },
                            name: { type: 'string' },
                        },
                    },
                },
                number_of_seasons: { type: 'number', example: 8 },
                number_of_episodes: { type: 'number', example: 73 },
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
    __param(2, (0, common_1.Query)('append_to_response')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbDetailsController.prototype, "getTvDetails", null);
exports.LocalTmdbDetailsController = LocalTmdbDetailsController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Details'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_details_service_1.LocalTmdbDetailsService])
], LocalTmdbDetailsController);
//# sourceMappingURL=local-tmdb-details.controller.js.map