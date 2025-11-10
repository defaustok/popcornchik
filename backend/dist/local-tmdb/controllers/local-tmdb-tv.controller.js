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
exports.LocalTmdbTvController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_tv_service_1 = require("../services/local-tmdb-tv.service");
let LocalTmdbTvController = class LocalTmdbTvController {
    tvService;
    constructor(tvService) {
        this.tvService = tvService;
    }
    async getPopularTvShows(page, language, region) {
        const pageNum = Math.max(1, Number(page) || 1);
        return this.tvService.getPopularTvShows(pageNum, language, region);
    }
    async getTopRatedTvShows(page, language, region) {
        const pageNum = Math.max(1, Number(page) || 1);
        return this.tvService.getTopRatedTvShows(pageNum, language, region);
    }
    async getTrendingTvShows(timeWindow, page, language) {
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        if (timeWindow !== 'day' && timeWindow !== 'week') {
            return { status_code: 400, status_message: 'Invalid time_window parameter. Must be "day" or "week"' };
        }
        return await this.tvService.getTrendingTvShows(timeWindow, pageNum, language);
    }
};
exports.LocalTmdbTvController = LocalTmdbTvController;
__decorate([
    (0, common_1.Get)('tv/popular'),
    (0, swagger_1.ApiOperation)({ summary: 'Popular TV shows', description: 'Get popular TV shows ordered by popularity.' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Popular TV shows retrieved successfully' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Query)('region')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbTvController.prototype, "getPopularTvShows", null);
__decorate([
    (0, common_1.Get)('tv/top_rated'),
    (0, swagger_1.ApiOperation)({ summary: 'Top-rated TV shows', description: 'Get top-rated TV shows ordered by vote average.' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Top-rated TV shows retrieved successfully' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Query)('region')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbTvController.prototype, "getTopRatedTvShows", null);
__decorate([
    (0, common_1.Get)('trending/tv/:time_window'),
    (0, swagger_1.ApiOperation)({
        summary: 'Trending TV Shows',
        description: 'Get the trending TV shows on TMDB.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'time_window',
        description: 'Time window for trending (day or week)',
        required: true,
        type: 'string',
        example: 'day',
        enum: ['day', 'week'],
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
        description: 'Trending TV shows retrieved successfully',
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
                            genre_ids: { type: 'array', items: { type: 'number' }, example: [18, 80] },
                            id: { type: 'number', example: 1396 },
                            original_language: { type: 'string', example: 'en' },
                            original_name: { type: 'string', example: 'Breaking Bad' },
                            overview: { type: 'string', example: 'When Walter White...' },
                            popularity: { type: 'number', example: 45.2 },
                            poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
                            first_air_date: { type: 'string', example: '2008-01-20' },
                            name: { type: 'string', example: 'Breaking Bad' },
                            origin_country: { type: 'array', items: { type: 'string' }, example: ['US'] },
                            vote_average: { type: 'number', example: 9.5 },
                            vote_count: { type: 'number', example: 12345 },
                            media_type: { type: 'string', example: 'tv' },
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
    __param(0, (0, common_1.Param)('time_window')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbTvController.prototype, "getTrendingTvShows", null);
exports.LocalTmdbTvController = LocalTmdbTvController = __decorate([
    (0, swagger_1.ApiTags)('Local TMDB TV'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_tv_service_1.LocalTmdbTvService])
], LocalTmdbTvController);
//# sourceMappingURL=local-tmdb-tv.controller.js.map