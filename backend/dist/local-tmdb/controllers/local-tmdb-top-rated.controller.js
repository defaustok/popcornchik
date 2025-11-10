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
exports.LocalTmdbTopRatedController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_top_rated_service_1 = require("../services/local-tmdb-top-rated.service");
let LocalTmdbTopRatedController = class LocalTmdbTopRatedController {
    topRatedService;
    constructor(topRatedService) {
        this.topRatedService = topRatedService;
    }
    async getTopRatedMovies(language, page, region) {
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        return await this.topRatedService.getTopRatedMovies(pageNum, language, region);
    }
};
exports.LocalTmdbTopRatedController = LocalTmdbTopRatedController;
__decorate([
    (0, common_1.Get)('movie/top_rated'),
    (0, swagger_1.ApiOperation)({
        summary: 'Top Rated Movies',
        description: 'Get a list of movies ordered by rating.',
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
        description: 'Top rated movies retrieved successfully',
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
                            id: { type: 'number', example: 550 },
                            original_language: { type: 'string', example: 'en' },
                            original_title: { type: 'string', example: 'Fight Club' },
                            overview: { type: 'string', example: 'An insomniac office worker...' },
                            popularity: { type: 'number', example: 42.5 },
                            poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
                            release_date: { type: 'string', example: '1999-10-15' },
                            title: { type: 'string', example: 'Fight Club' },
                            video: { type: 'boolean', example: false },
                            vote_average: { type: 'number', example: 8.4 },
                            vote_count: { type: 'number', example: 23456 },
                        },
                    },
                },
                total_pages: { type: 'number', example: 500 },
                total_results: { type: 'number', example: 10000 },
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
    __param(0, (0, common_1.Query)('language')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('region')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbTopRatedController.prototype, "getTopRatedMovies", null);
exports.LocalTmdbTopRatedController = LocalTmdbTopRatedController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Movies'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_top_rated_service_1.LocalTmdbTopRatedService])
], LocalTmdbTopRatedController);
//# sourceMappingURL=local-tmdb-top-rated.controller.js.map