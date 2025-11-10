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
exports.LocalTmdbKeywordsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_keywords_service_1 = require("../services/local-tmdb-keywords.service");
let LocalTmdbKeywordsController = class LocalTmdbKeywordsController {
    keywordsService;
    constructor(keywordsService) {
        this.keywordsService = keywordsService;
    }
    async getMovieKeywords(movieId) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const keywords = await this.keywordsService.getMovieKeywords(movieIdNum);
        if (!keywords) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return keywords;
    }
    async getTvKeywords(tvId) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const keywords = await this.keywordsService.getTvKeywords(tvIdNum);
        if (!keywords) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return keywords;
    }
};
exports.LocalTmdbKeywordsController = LocalTmdbKeywordsController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/keywords'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie keywords',
        description: 'Retrieve keywords associated with a specific movie by its ID.',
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
        description: 'Movie keywords retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 550 },
                keywords: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 180547 },
                            name: { type: 'string', example: 'support group' },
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
], LocalTmdbKeywordsController.prototype, "getMovieKeywords", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/keywords'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show keywords',
        description: 'Retrieve keywords associated with a specific TV show by its ID.',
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
        description: 'TV show keywords retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 1399 },
                keywords: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 109051 },
                            name: { type: 'string', example: 'based on novel or book' },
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
], LocalTmdbKeywordsController.prototype, "getTvKeywords", null);
exports.LocalTmdbKeywordsController = LocalTmdbKeywordsController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Keywords'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_keywords_service_1.LocalTmdbKeywordsService])
], LocalTmdbKeywordsController);
//# sourceMappingURL=local-tmdb-keywords.controller.js.map