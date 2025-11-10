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
var TMDBTrendingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBTrendingService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBTrendingService = TMDBTrendingService_1 = class TMDBTrendingService {
    logger = new common_1.Logger(TMDBTrendingService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async getTrendingMovies(timeWindow = 'week', page = 1, language) {
        try {
            const response = await this.tmdbClient.trending({
                media_type: 'movie',
                time_window: timeWindow,
                language: language || 'en-US',
            });
            this.logger.debug(`Fetched trending movies (${timeWindow}) page ${page}`);
            return response;
        }
        catch (error) {
            this.logger.error(`Failed to fetch trending movies:`, error);
            throw new Error('Failed to fetch trending movies');
        }
    }
    async getTrendingTvShows(timeWindow = 'week', page = 1, language) {
        try {
            const response = await this.tmdbClient.trending({
                media_type: 'tv',
                time_window: timeWindow,
                language: language || 'en-US',
            });
            this.logger.debug(`Fetched trending TV shows (${timeWindow}) page ${page}`);
            return response;
        }
        catch (error) {
            this.logger.error(`Failed to fetch trending TV shows:`, error);
            throw new Error('Failed to fetch trending TV shows');
        }
    }
};
exports.TMDBTrendingService = TMDBTrendingService;
exports.TMDBTrendingService = TMDBTrendingService = TMDBTrendingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBTrendingService);
//# sourceMappingURL=tmdb-trending.service.js.map