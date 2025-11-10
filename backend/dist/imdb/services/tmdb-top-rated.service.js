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
var TMDBTopRatedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBTopRatedService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBTopRatedService = TMDBTopRatedService_1 = class TMDBTopRatedService {
    logger = new common_1.Logger(TMDBTopRatedService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async getTopRatedMovies(page = 1, language) {
        try {
            const response = await this.tmdbClient.movieTopRated({
                page,
                language: language || 'en-US',
            });
            this.logger.debug(`Fetched top-rated movies page ${page}`);
            return response;
        }
        catch (error) {
            this.logger.error(`Failed to fetch top-rated movies:`, error);
            throw new Error('Failed to fetch top-rated movies');
        }
    }
    async getTopRatedTvShows(page = 1, language) {
        try {
            const response = await this.tmdbClient.tvTopRated({
                page,
                language: language || 'en-US',
            });
            this.logger.debug(`Fetched top-rated TV shows page ${page}`);
            return response;
        }
        catch (error) {
            this.logger.error(`Failed to fetch top-rated TV shows:`, error);
            throw new Error('Failed to fetch top-rated TV shows');
        }
    }
};
exports.TMDBTopRatedService = TMDBTopRatedService;
exports.TMDBTopRatedService = TMDBTopRatedService = TMDBTopRatedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBTopRatedService);
//# sourceMappingURL=tmdb-top-rated.service.js.map