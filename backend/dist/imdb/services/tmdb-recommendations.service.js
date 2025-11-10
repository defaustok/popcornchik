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
var TMDBRecommendationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBRecommendationsService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBRecommendationsService = TMDBRecommendationsService_1 = class TMDBRecommendationsService {
    logger = new common_1.Logger(TMDBRecommendationsService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async fetchRecommendations(tmdbId, mediaType) {
        try {
            let data;
            if (mediaType === 'movie') {
                data = await this.tmdbClient.movieRecommendations(tmdbId);
            }
            else {
                data = await this.tmdbClient.tvRecommendations(tmdbId);
            }
            this.logger.debug(`Fetched ${mediaType} recommendations for ID: ${tmdbId}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch recommendations for ${mediaType} ID: ${tmdbId}`, error);
            throw error;
        }
    }
    async fetchSimilar(tmdbId, mediaType) {
        try {
            let data;
            if (mediaType === 'movie') {
                data = await this.tmdbClient.movieSimilar(tmdbId);
            }
            else {
                data = await this.tmdbClient.tvSimilar(tmdbId);
            }
            this.logger.debug(`Fetched ${mediaType} similar content for ID: ${tmdbId}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch similar content for ${mediaType} ID: ${tmdbId}`, error);
            throw error;
        }
    }
};
exports.TMDBRecommendationsService = TMDBRecommendationsService;
exports.TMDBRecommendationsService = TMDBRecommendationsService = TMDBRecommendationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBRecommendationsService);
//# sourceMappingURL=tmdb-recommendations.service.js.map