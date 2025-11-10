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
exports.LocalTmdbChangesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_changes_service_1 = require("../services/local-tmdb-changes.service");
let LocalTmdbChangesController = class LocalTmdbChangesController {
    changesService;
    constructor(changesService) {
        this.changesService = changesService;
    }
    async getMovieChanges(movieId, startDate, endDate) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const changes = await this.changesService.getMovieChanges(movieIdNum, startDate, endDate);
        if (!changes) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return changes;
    }
    async getTvChanges(tvId, startDate, endDate) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const changes = await this.changesService.getTvChanges(tvIdNum, startDate, endDate);
        if (!changes) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return changes;
    }
};
exports.LocalTmdbChangesController = LocalTmdbChangesController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/changes'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie changes',
        description: 'Retrieve a list of changes for a specific movie by its ID. Supports date range filtering.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'movie_id',
        description: 'The ID of the movie',
        required: true,
        type: 'integer',
        example: 550,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'start_date',
        description: 'Start date for filtering changes (format: YYYY-MM-DD)',
        required: false,
        type: 'string',
        example: '2023-01-01',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'end_date',
        description: 'End date for filtering changes (format: YYYY-MM-DD)',
        required: false,
        type: 'string',
        example: '2023-12-31',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Movie changes retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                changes: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            key: { type: 'string', example: 'cast' },
                            items: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        id: { type: 'string', example: '5f5c3b7d1c8f1a003e8b4567' },
                                        action: { type: 'string', example: 'added' },
                                        time: { type: 'string', example: '2023-01-15T10:30:00Z' },
                                        value: { type: 'object', additionalProperties: true },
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
    __param(1, (0, common_1.Query)('start_date')),
    __param(2, (0, common_1.Query)('end_date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbChangesController.prototype, "getMovieChanges", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/changes'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show changes',
        description: 'Retrieve a list of changes for a specific TV show by its ID. Supports date range filtering.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'tv_id',
        description: 'The ID of the TV show',
        required: true,
        type: 'integer',
        example: 1399,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'start_date',
        description: 'Start date for filtering changes (format: YYYY-MM-DD)',
        required: false,
        type: 'string',
        example: '2023-01-01',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'end_date',
        description: 'End date for filtering changes (format: YYYY-MM-DD)',
        required: false,
        type: 'string',
        example: '2023-12-31',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'TV show changes retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                changes: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            key: { type: 'string', example: 'cast' },
                            items: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        id: { type: 'string', example: '5f5c3b7d1c8f1a003e8b4567' },
                                        action: { type: 'string', example: 'added' },
                                        time: { type: 'string', example: '2023-01-15T10:30:00Z' },
                                        value: { type: 'object', additionalProperties: true },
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
    __param(1, (0, common_1.Query)('start_date')),
    __param(2, (0, common_1.Query)('end_date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbChangesController.prototype, "getTvChanges", null);
exports.LocalTmdbChangesController = LocalTmdbChangesController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Changes'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_changes_service_1.LocalTmdbChangesService])
], LocalTmdbChangesController);
//# sourceMappingURL=local-tmdb-changes.controller.js.map