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
var TMDBPopularService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBPopularService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBPopularService = TMDBPopularService_1 = class TMDBPopularService {
    logger = new common_1.Logger(TMDBPopularService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async getPopularMovies(page = 1, language) {
        try {
            const response = await this.tmdbClient.moviePopular({
                page,
                language: language || 'en-US',
            });
            this.logger.debug(`Fetched popular movies page ${page}`);
            return response;
        }
        catch (error) {
            this.logger.error(`Failed to fetch popular movies:`, error);
            throw new Error('Failed to fetch popular movies');
        }
    }
    async getPopularTvShows(page = 1, language) {
        try {
            const response = await this.tmdbClient.tvPopular({
                page,
                language: language || 'en-US',
            });
            this.logger.debug(`Fetched popular TV shows page ${page}`);
            return response;
        }
        catch (error) {
            this.logger.error(`Failed to fetch popular TV shows:`, error);
            throw new Error('Failed to fetch popular TV shows');
        }
    }
};
exports.TMDBPopularService = TMDBPopularService;
exports.TMDBPopularService = TMDBPopularService = TMDBPopularService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBPopularService);
//# sourceMappingURL=tmdb-popular.service.js.map