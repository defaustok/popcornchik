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
exports.LocalTmdbGenresController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_genre_service_1 = require("../services/local-tmdb-genre.service");
let LocalTmdbGenresController = class LocalTmdbGenresController {
    genreService;
    constructor(genreService) {
        this.genreService = genreService;
    }
    async getMovieGenres(language = 'en-US') {
        return this.genreService.getMovieGenres(language);
    }
    async getTvGenres(language = 'en-US') {
        return this.genreService.getTvGenres(language);
    }
};
exports.LocalTmdbGenresController = LocalTmdbGenresController;
__decorate([
    (0, common_1.Get)('movie/list'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie genres',
        description: 'Get the list of official genres for movies.'
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language in ISO 639-1 format',
        required: false,
        example: 'en-US'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Movie genres retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                genres: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 28 },
                            name: { type: 'string', example: 'Action' },
                        },
                    },
                },
            },
        },
    }),
    __param(0, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbGenresController.prototype, "getMovieGenres", null);
__decorate([
    (0, common_1.Get)('tv/list'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV genres',
        description: 'Get the list of official genres for TV shows.'
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language in ISO 639-1 format',
        required: false,
        example: 'en-US'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'TV genres retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                genres: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 10759 },
                            name: { type: 'string', example: 'Action & Adventure' },
                        },
                    },
                },
            },
        },
    }),
    __param(0, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbGenresController.prototype, "getTvGenres", null);
exports.LocalTmdbGenresController = LocalTmdbGenresController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Genre'),
    (0, common_1.Controller)('local-tmdb/genre'),
    __metadata("design:paramtypes", [local_tmdb_genre_service_1.LocalTmdbGenreService])
], LocalTmdbGenresController);
//# sourceMappingURL=local-tmdb-genres.controller.js.map