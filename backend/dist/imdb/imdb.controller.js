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
exports.ImdbController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const imdb_service_1 = require("./imdb.service");
let ImdbController = class ImdbController {
    imdb;
    constructor(imdb) {
        this.imdb = imdb;
    }
    async searchInImdb(query, type, page, includeAdult, language, req, res) {
        const userId = Number(req?.user?.userId || 0);
        if (!userId)
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        if (!query)
            return res
                .status(400)
                .json({ success: false, error: 'Search query is required' });
        try {
            const pageNum = page ? parseInt(page, 10) : 1;
            if (isNaN(pageNum) || pageNum < 1) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid page number' });
            }
            const includeAdultBool = includeAdult === 'true';
            const languageCode = language || 'en-US';
            const searchResults = await this.imdb.searchMoviesAndTV(query, type, pageNum, includeAdultBool, languageCode);
            return res.json({ success: true, data: searchResults });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async findByImdbId(imdbId, language, req, res) {
        const userId = Number(req?.user?.userId || 0);
        if (!userId)
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        if (!imdbId)
            return res
                .status(400)
                .json({ success: false, error: 'IMDb ID is required' });
        try {
            const languageCode = language || 'en-US';
            const result = await this.imdb.findByImdbId(imdbId, languageCode);
            return res.json({ success: true, data: result });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async getMovieDetails(tmdbId, language, req, res) {
        const userId = Number(req?.user?.userId || 0);
        if (!userId)
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        try {
            const tmdbIdNum = parseInt(tmdbId, 10);
            if (isNaN(tmdbIdNum)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid TMDB ID' });
            }
            const languageCode = language || 'en-US';
            const details = await this.imdb.getMovieDetails(tmdbIdNum, languageCode);
            return res.json({ success: true, data: details });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async getMovieCredits(tmdbId, language, req, res) {
        const userId = Number(req?.user?.userId || 0);
        if (!userId)
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        try {
            const tmdbIdNum = parseInt(tmdbId, 10);
            if (isNaN(tmdbIdNum)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid TMDB ID' });
            }
            const languageCode = language || 'en-US';
            const credits = await this.imdb.getMovieCredits(tmdbIdNum, languageCode);
            return res.json({ success: true, data: credits });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async getTVDetails(tmdbId, language, req, res) {
        const userId = Number(req?.user?.userId || 0);
        if (!userId)
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        try {
            const tmdbIdNum = parseInt(tmdbId, 10);
            if (isNaN(tmdbIdNum)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid TMDB ID' });
            }
            const languageCode = language || 'en-US';
            const details = await this.imdb.getTVDetails(tmdbIdNum, languageCode);
            return res.json({ success: true, data: details });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async getTVCredits(tmdbId, language, req, res) {
        const userId = Number(req?.user?.userId || 0);
        if (!userId)
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        try {
            const tmdbIdNum = parseInt(tmdbId, 10);
            if (isNaN(tmdbIdNum)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid TMDB ID' });
            }
            const languageCode = language || 'en-US';
            const credits = await this.imdb.getTVCredits(tmdbIdNum, languageCode);
            return res.json({ success: true, data: credits });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async getTorrentImdbData(identifier, res) {
        try {
            const imdb = await this.imdb.fetchIMDBData(identifier);
            return res.json({ success: true, imdb });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async getCacheStats(req, res) {
        const userId = Number(req?.user?.userId || 0);
        if (!userId)
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        try {
            const stats = this.imdb.getCacheStats();
            return res.json({ success: true, data: stats });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async clearCache(req, res) {
        const userId = Number(req?.user?.userId || 0);
        if (!userId)
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        try {
            this.imdb.clearCache();
            return res.json({
                success: true,
                message: 'IMDb cache cleared successfully',
            });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async publicSearchInImdb(query, type, page, includeAdult, language, req, res) {
        if (!query)
            return res
                .status(400)
                .json({ success: false, error: 'Search query is required' });
        try {
            const pageNum = page ? parseInt(page, 10) : 1;
            if (isNaN(pageNum) || pageNum < 1) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid page number' });
            }
            const includeAdultBool = includeAdult === 'true';
            const languageCode = language || 'en-US';
            const searchResults = await this.imdb.searchMoviesAndTV(query, type, pageNum, includeAdultBool, languageCode);
            return res.json({ success: true, data: searchResults });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async publicGetMovieDetails(tmdbId, language, req, res) {
        try {
            const tmdbIdNum = parseInt(tmdbId, 10);
            if (isNaN(tmdbIdNum)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid TMDB ID' });
            }
            const languageCode = language || 'en-US';
            const details = await this.imdb.getMovieDetails(tmdbIdNum, languageCode);
            return res.json({ success: true, data: details });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async publicGetMovieCredits(tmdbId, language, req, res) {
        try {
            const tmdbIdNum = parseInt(tmdbId, 10);
            if (isNaN(tmdbIdNum)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid TMDB ID' });
            }
            const languageCode = language || 'en-US';
            const credits = await this.imdb.getMovieCredits(tmdbIdNum, languageCode);
            return res.json({ success: true, data: credits });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async publicGetTVDetails(tmdbId, language, req, res) {
        try {
            const tmdbIdNum = parseInt(tmdbId, 10);
            if (isNaN(tmdbIdNum)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid TMDB ID' });
            }
            const languageCode = language || 'en-US';
            const details = await this.imdb.getTVDetails(tmdbIdNum, languageCode);
            return res.json({ success: true, data: details });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async publicGetTVCredits(tmdbId, language, req, res) {
        try {
            const tmdbIdNum = parseInt(tmdbId, 10);
            if (isNaN(tmdbIdNum)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid TMDB ID' });
            }
            const languageCode = language || 'en-US';
            const credits = await this.imdb.getTVCredits(tmdbIdNum, languageCode);
            return res.json({ success: true, data: credits });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async publicFindByImdbId(imdbId, language, req, res) {
        if (!imdbId)
            return res
                .status(400)
                .json({ success: false, error: 'IMDb ID is required' });
        try {
            const languageCode = language || 'en-US';
            const result = await this.imdb.findByImdbId(imdbId, languageCode);
            return res.json({ success: true, data: result });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
};
exports.ImdbController = ImdbController;
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('search'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Search movies and TV shows',
        description: 'Search TMDB database for movies, TV shows, or both using a query string',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'query',
        required: true,
        description: 'Search query string',
        example: 'Inception',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'type',
        required: false,
        enum: ['movie', 'tv', 'multi'],
        description: 'Content type to search',
        example: 'movie',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        description: 'Page number for pagination',
        example: '1',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'include_adult',
        required: false,
        description: 'Include adult content',
        example: 'false',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        required: false,
        description: 'Language code for localized results',
        example: 'en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Search completed successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                data: {
                    type: 'object',
                    properties: {
                        page: { type: 'number', example: 1 },
                        results: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    id: { type: 'number', example: 27205 },
                                    title: { type: 'string', example: 'Inception' },
                                    overview: {
                                        type: 'string',
                                        example: 'A thief who steals corporate secrets...',
                                    },
                                    poster_path: {
                                        type: 'string',
                                        example: '/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
                                    },
                                    release_date: { type: 'string', example: '2010-07-15' },
                                    vote_average: { type: 'number', example: 8.4 },
                                    media_type: { type: 'string', example: 'movie' },
                                },
                            },
                        },
                        total_pages: { type: 'number', example: 1 },
                        total_results: { type: 'number', example: 1 },
                    },
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Missing query or invalid parameters',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Invalid or missing JWT token',
    }),
    __param(0, (0, common_1.Query)('query')),
    __param(1, (0, common_1.Query)('type')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('include_adult')),
    __param(4, (0, common_1.Query)('language')),
    __param(5, (0, common_1.Req)()),
    __param(6, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "searchInImdb", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('find/:imdbId'),
    __param(0, (0, common_1.Param)('imdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "findByImdbId", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('movie/:tmdbId'),
    __param(0, (0, common_1.Param)('tmdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "getMovieDetails", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('movie/:tmdbId/credits'),
    __param(0, (0, common_1.Param)('tmdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "getMovieCredits", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('tv/:tmdbId'),
    __param(0, (0, common_1.Param)('tmdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "getTVDetails", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('tv/:tmdbId/credits'),
    __param(0, (0, common_1.Param)('tmdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "getTVCredits", null);
__decorate([
    (0, common_1.Get)('torrent/:identifier'),
    __param(0, (0, common_1.Param)('identifier')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "getTorrentImdbData", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)('cache/stats'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "getCacheStats", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)('cache/clear'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "clearCache", null);
__decorate([
    (0, common_1.Get)('public/search'),
    __param(0, (0, common_1.Query)('query')),
    __param(1, (0, common_1.Query)('type')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('include_adult')),
    __param(4, (0, common_1.Query)('language')),
    __param(5, (0, common_1.Req)()),
    __param(6, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "publicSearchInImdb", null);
__decorate([
    (0, common_1.Get)('public/movie/:tmdbId'),
    __param(0, (0, common_1.Param)('tmdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "publicGetMovieDetails", null);
__decorate([
    (0, common_1.Get)('public/movie/:tmdbId/credits'),
    __param(0, (0, common_1.Param)('tmdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "publicGetMovieCredits", null);
__decorate([
    (0, common_1.Get)('public/tv/:tmdbId'),
    __param(0, (0, common_1.Param)('tmdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "publicGetTVDetails", null);
__decorate([
    (0, common_1.Get)('public/tv/:tmdbId/credits'),
    __param(0, (0, common_1.Param)('tmdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "publicGetTVCredits", null);
__decorate([
    (0, common_1.Get)('public/find/:imdbId'),
    __param(0, (0, common_1.Param)('imdbId')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ImdbController.prototype, "publicFindByImdbId", null);
exports.ImdbController = ImdbController = __decorate([
    (0, swagger_1.ApiTags)('IMDB/TMDB'),
    (0, common_1.Controller)('api/imdb'),
    __metadata("design:paramtypes", [imdb_service_1.ImdbService])
], ImdbController);
//# sourceMappingURL=imdb.controller.js.map