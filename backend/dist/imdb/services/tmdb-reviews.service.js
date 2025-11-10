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
var TMDBReviewsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBReviewsService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBReviewsService = TMDBReviewsService_1 = class TMDBReviewsService {
    logger = new common_1.Logger(TMDBReviewsService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async fetchReviews(tmdbId, mediaType) {
        try {
            let data;
            if (mediaType === 'movie') {
                data = await this.tmdbClient.movieReviews(tmdbId);
            }
            else {
                data = await this.tmdbClient.tvReviews(tmdbId);
            }
            this.logger.debug(`Fetched ${mediaType} reviews for ID: ${tmdbId}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch reviews for ${mediaType} ID: ${tmdbId}`, error);
            throw error;
        }
    }
};
exports.TMDBReviewsService = TMDBReviewsService;
exports.TMDBReviewsService = TMDBReviewsService = TMDBReviewsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBReviewsService);
//# sourceMappingURL=tmdb-reviews.service.js.map