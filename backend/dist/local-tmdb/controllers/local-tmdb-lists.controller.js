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
exports.LocalTmdbListsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_lists_service_1 = require("../services/local-tmdb-lists.service");
let LocalTmdbListsController = class LocalTmdbListsController {
    listsService;
    constructor(listsService) {
        this.listsService = listsService;
    }
    async getMovieLists(movieId, page, language) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const lists = await this.listsService.getMovieLists(movieIdNum, pageNum, language);
        if (!lists) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return lists;
    }
    async getTvLists(tvId, page, language) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const lists = await this.listsService.getTvLists(tvIdNum, pageNum, language);
        if (!lists) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return lists;
    }
};
exports.LocalTmdbListsController = LocalTmdbListsController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/lists'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie lists',
        description: 'Retrieve lists that contain a specific movie by its ID. Supports pagination and language filtering.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'movie_id',
        description: 'The ID of the movie',
        required: true,
        type: 'integer',
        example: 550,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        description: 'Page number for pagination (minimum: 1)',
        required: false,
        type: 'integer',
        example: 1,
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
        description: 'Movie lists retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 550 },
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            description: { type: 'string', example: 'Great movies to watch' },
                            favorite_count: { type: 'number', example: 42 },
                            id: { type: 'number', example: 12345 },
                            item_count: { type: 'number', example: 15 },
                            iso_639_1: { type: 'string', example: 'en' },
                            list_type: { type: 'string', example: 'movie' },
                            name: { type: 'string', example: 'Must Watch Movies' },
                            poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
                        },
                    },
                },
                total_pages: { type: 'number', example: 1 },
                total_results: { type: 'number', example: 5 },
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
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbListsController.prototype, "getMovieLists", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/lists'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show lists',
        description: 'Retrieve lists that contain a specific TV show by its ID. Supports pagination and language filtering.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'tv_id',
        description: 'The ID of the TV show',
        required: true,
        type: 'integer',
        example: 1399,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        description: 'Page number for pagination (minimum: 1)',
        required: false,
        type: 'integer',
        example: 1,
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
        description: 'TV show lists retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1399 },
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            description: { type: 'string', example: 'Great TV shows to watch' },
                            favorite_count: { type: 'number', example: 42 },
                            id: { type: 'number', example: 12345 },
                            item_count: { type: 'number', example: 15 },
                            iso_639_1: { type: 'string', example: 'en' },
                            list_type: { type: 'string', example: 'tv' },
                            name: { type: 'string', example: 'Must Watch TV Shows' },
                            poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
                        },
                    },
                },
                total_pages: { type: 'number', example: 1 },
                total_results: { type: 'number', example: 5 },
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
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbListsController.prototype, "getTvLists", null);
exports.LocalTmdbListsController = LocalTmdbListsController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Lists'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_lists_service_1.LocalTmdbListsService])
], LocalTmdbListsController);
//# sourceMappingURL=local-tmdb-lists.controller.js.map