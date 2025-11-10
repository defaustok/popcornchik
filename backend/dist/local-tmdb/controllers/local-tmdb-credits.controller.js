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
exports.LocalTmdbCreditsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_credits_service_1 = require("../services/local-tmdb-credits.service");
let LocalTmdbCreditsController = class LocalTmdbCreditsController {
    creditsService;
    constructor(creditsService) {
        this.creditsService = creditsService;
    }
    async getMovieCredits(movieId, language) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const credits = await this.creditsService.getMovieCredits(movieIdNum, language);
        if (!credits) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return credits;
    }
    async getTvCredits(tvId, language) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const credits = await this.creditsService.getTvCredits(tvIdNum, language);
        if (!credits) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return credits;
    }
};
exports.LocalTmdbCreditsController = LocalTmdbCreditsController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/credits'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie credits',
        description: 'Retrieve cast and crew information for a specific movie by its ID.',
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
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Movie credits retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                cast: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 819 },
                            name: { type: 'string', example: 'Edward Norton' },
                            character: { type: 'string', example: 'The Narrator' },
                            order: { type: 'number', example: 0 },
                            profile_path: { type: 'string', example: '/5XBzD5Wu2R5uwRkVJxPpLMgw4n.jpg' },
                        },
                    },
                },
                crew: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 7467 },
                            name: { type: 'string', example: 'David Fincher' },
                            job: { type: 'string', example: 'Director' },
                            department: { type: 'string', example: 'Directing' },
                            profile_path: { type: 'string', example: '/81sI3n2z7GL._SY445_.jpg' },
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
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbCreditsController.prototype, "getMovieCredits", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/credits'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV show credits',
        description: 'Retrieve cast and crew information for a specific TV show by its ID.',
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
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'TV show credits retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                cast: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 117642 },
                            name: { type: 'string', example: 'Peter Dinklage' },
                            character: { type: 'string', example: 'Tyrion Lannister' },
                            order: { type: 'number', example: 0 },
                            profile_path: { type: 'string', example: '/lVvogxL9kXnL1rJV7ZqT7m6Zd8.jpg' },
                        },
                    },
                },
                crew: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 66633 },
                            name: { type: 'string', example: 'David Benioff' },
                            job: { type: 'string', example: 'Writer' },
                            department: { type: 'string', example: 'Writing' },
                            profile_path: { type: 'string', example: '/8yUoRqN1J5wGY6dU1LO6b2d8Zp.jpg' },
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
    __param(1, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbCreditsController.prototype, "getTvCredits", null);
exports.LocalTmdbCreditsController = LocalTmdbCreditsController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Credits'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_credits_service_1.LocalTmdbCreditsService])
], LocalTmdbCreditsController);
//# sourceMappingURL=local-tmdb-credits.controller.js.map