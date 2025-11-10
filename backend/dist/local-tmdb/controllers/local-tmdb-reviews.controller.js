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
exports.LocalTmdbReviewsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_reviews_service_1 = require("../services/local-tmdb-reviews.service");
let LocalTmdbReviewsController = class LocalTmdbReviewsController {
    reviewsService;
    constructor(reviewsService) {
        this.reviewsService = reviewsService;
    }
    async getMovieReviews(movieId, language, page) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const reviews = await this.reviewsService.getMovieReviews(movieIdNum, language, pageNum);
        if (!reviews) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return reviews;
    }
    async getTvReviews(tvId, language, page) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const reviews = await this.reviewsService.getTvReviews(tvIdNum, language, pageNum);
        if (!reviews) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return reviews;
    }
};
exports.LocalTmdbReviewsController = LocalTmdbReviewsController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/reviews'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie reviews',
        description: 'Retrieve user reviews for a specific movie by its ID with pagination support.',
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
        name: 'page',
        description: 'Page number for pagination (minimum: 1)',
        required: false,
        type: 'integer',
        example: 1,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Movie reviews retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string', example: '5c9294240e0a267cd516835f' },
                            author: { type: 'string', example: 'John Doe' },
                            author_details: {
                                type: 'object',
                                properties: {
                                    name: { type: 'string', example: 'John Doe' },
                                    username: { type: 'string', example: 'johndoe' },
                                    avatar_path: { type: 'string', example: '/avatar.jpg' },
                                    rating: { type: 'number', example: 8.5 },
                                },
                            },
                            content: { type: 'string', example: 'Great movie with excellent acting...' },
                            created_at: { type: 'string', example: '2023-01-15T00:00:00.000Z' },
                            updated_at: { type: 'string', example: '2023-01-15T00:00:00.000Z' },
                            url: { type: 'string', example: 'https://example.com/review/123' },
                        },
                    },
                },
                total_pages: { type: 'number', example: 5 },
                total_results: { type: 'number', example: 98 },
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
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbReviewsController.prototype, "getMovieReviews", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/reviews'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show reviews',
        description: 'Retrieve user reviews for a specific TV show by its ID with pagination support.',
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
        name: 'page',
        description: 'Page number for pagination (minimum: 1)',
        required: false,
        type: 'integer',
        example: 1,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'TV show reviews retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string', example: '5c9294240e0a267cd5168360' },
                            author: { type: 'string', example: 'Jane Smith' },
                            author_details: {
                                type: 'object',
                                properties: {
                                    name: { type: 'string', example: 'Jane Smith' },
                                    username: { type: 'string', example: 'janesmith' },
                                    avatar_path: { type: 'string', example: '/avatar2.jpg' },
                                    rating: { type: 'number', example: 9.0 },
                                },
                            },
                            content: { type: 'string', example: 'Amazing series with incredible character development...' },
                            created_at: { type: 'string', example: '2023-02-20T00:00:00.000Z' },
                            updated_at: { type: 'string', example: '2023-02-20T00:00:00.000Z' },
                            url: { type: 'string', example: 'https://example.com/review/456' },
                        },
                    },
                },
                total_pages: { type: 'number', example: 8 },
                total_results: { type: 'number', example: 156 },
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
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbReviewsController.prototype, "getTvReviews", null);
exports.LocalTmdbReviewsController = LocalTmdbReviewsController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Reviews'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_reviews_service_1.LocalTmdbReviewsService])
], LocalTmdbReviewsController);
//# sourceMappingURL=local-tmdb-reviews.controller.js.map