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
exports.LocalTmdbLatestController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_latest_service_1 = require("../services/local-tmdb-latest.service");
let LocalTmdbLatestController = class LocalTmdbLatestController {
    latestService;
    constructor(latestService) {
        this.latestService = latestService;
    }
    async getLatestMovie(language) {
        const latestMovie = await this.latestService.getLatestMovie(language);
        if (!latestMovie) {
            return { status_code: 404, status_message: 'No movies found' };
        }
        return latestMovie;
    }
    async getLatestTvShow(language) {
        const latestTvShow = await this.latestService.getLatestTvShow(language);
        if (!latestTvShow) {
            return { status_code: 404, status_message: 'No TV shows found' };
        }
        return latestTvShow;
    }
};
exports.LocalTmdbLatestController = LocalTmdbLatestController;
__decorate([
    (0, common_1.Get)('movie/latest'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get latest movie',
        description: 'Retrieve the most recently added movie to the database.',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language code for localized content (e.g., en-US, fr-FR)',
        required: false,
        type: 'string',
        example: 'en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Latest movie retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                adult: { type: 'boolean', example: false },
                backdrop_path: { type: 'string', nullable: true, example: '/example.jpg' },
                belongs_to_collection: { type: 'object', nullable: true },
                budget: { type: 'number', example: 63000000 },
                genres: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 18 },
                            name: { type: 'string', example: 'Drama' },
                        },
                    },
                },
                homepage: { type: 'string', nullable: true, example: 'https://example.com' },
                id: { type: 'number', example: 550 },
                imdb_id: { type: 'string', nullable: true, example: 'tt0137523' },
                original_language: { type: 'string', example: 'en' },
                original_title: { type: 'string', example: 'Fight Club' },
                overview: { type: 'string', example: 'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.' },
                popularity: { type: 'number', example: 42.234 },
                poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
                production_companies: { type: 'array', items: { type: 'object' } },
                production_countries: { type: 'array', items: { type: 'object' } },
                release_date: { type: 'string', example: '1999-10-15' },
                revenue: { type: 'number', example: 100853753 },
                runtime: { type: 'number', example: 139 },
                spoken_languages: { type: 'array', items: { type: 'object' } },
                status: { type: 'string', example: 'Released' },
                tagline: { type: 'string', example: 'How much can you know about yourself if you\'ve never been in a fight?' },
                title: { type: 'string', example: 'Fight Club' },
                video: { type: 'boolean', example: false },
                vote_average: { type: 'number', example: 8.4 },
                vote_count: { type: 'number', example: 23409 },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'No movies found',
        schema: {
            type: 'object',
            properties: {
                status_code: { type: 'number', example: 404 },
                status_message: { type: 'string', example: 'No movies found' },
            },
        },
    }),
    __param(0, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbLatestController.prototype, "getLatestMovie", null);
__decorate([
    (0, common_1.Get)('tv/latest'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get latest TV show',
        description: 'Retrieve the most recently added TV show to the database.',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language code for localized content (e.g., en-US, fr-FR)',
        required: false,
        type: 'string',
        example: 'en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Latest TV show retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                adult: { type: 'boolean', example: false },
                backdrop_path: { type: 'string', nullable: true, example: '/example.jpg' },
                created_by: { type: 'array', items: { type: 'object' } },
                episode_run_time: { type: 'array', items: { type: 'number' } },
                first_air_date: { type: 'string', example: '2011-04-17' },
                genres: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 18 },
                            name: { type: 'string', example: 'Drama' },
                        },
                    },
                },
                homepage: { type: 'string', nullable: true, example: 'https://example.com' },
                id: { type: 'number', example: 1399 },
                in_production: { type: 'boolean', example: false },
                languages: { type: 'array', items: { type: 'string' } },
                last_air_date: { type: 'string', example: '2019-05-19' },
                last_episode_to_air: { type: 'object', nullable: true },
                name: { type: 'string', example: 'Game of Thrones' },
                next_episode_to_air: { type: 'object', nullable: true },
                networks: { type: 'array', items: { type: 'object' } },
                number_of_episodes: { type: 'number', example: 73 },
                number_of_seasons: { type: 'number', example: 8 },
                origin_country: { type: 'array', items: { type: 'string' } },
                original_language: { type: 'string', example: 'en' },
                original_name: { type: 'string', example: 'Game of Thrones' },
                overview: { type: 'string', example: 'Seven noble families fight for control of the mythical land of Westeros.' },
                popularity: { type: 'number', example: 85.234 },
                poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
                production_companies: { type: 'array', items: { type: 'object' } },
                production_countries: { type: 'array', items: { type: 'object' } },
                seasons: { type: 'array', items: { type: 'object' } },
                spoken_languages: { type: 'array', items: { type: 'object' } },
                status: { type: 'string', example: 'Ended' },
                tagline: { type: 'string', example: 'Winter is Coming' },
                type: { type: 'string', example: 'Scripted' },
                vote_average: { type: 'number', example: 9.3 },
                vote_count: { type: 'number', example: 12345 },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'No TV shows found',
        schema: {
            type: 'object',
            properties: {
                status_code: { type: 'number', example: 404 },
                status_message: { type: 'string', example: 'No TV shows found' },
            },
        },
    }),
    __param(0, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbLatestController.prototype, "getLatestTvShow", null);
exports.LocalTmdbLatestController = LocalTmdbLatestController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Latest'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_latest_service_1.LocalTmdbLatestService])
], LocalTmdbLatestController);
//# sourceMappingURL=local-tmdb-latest.controller.js.map