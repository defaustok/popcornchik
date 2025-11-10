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
var TMDBVideosService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBVideosService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBVideosService = TMDBVideosService_1 = class TMDBVideosService {
    logger = new common_1.Logger(TMDBVideosService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async fetchVideos(tmdbId, mediaType, language) {
        try {
            let data;
            if (mediaType === 'movie') {
                const params = language ? { id: tmdbId, language } : { id: tmdbId };
                data = await this.tmdbClient.movieVideos(params);
            }
            else {
                const params = language ? { id: tmdbId, language } : { id: tmdbId };
                data = await this.tmdbClient.tvVideos(params);
            }
            this.logger.debug(`Fetched ${mediaType} videos for ID: ${tmdbId} in language: ${language}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch videos for ${mediaType} ID: ${tmdbId} in language: ${language}`, error);
            throw error;
        }
    }
};
exports.TMDBVideosService = TMDBVideosService;
exports.TMDBVideosService = TMDBVideosService = TMDBVideosService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBVideosService);
//# sourceMappingURL=tmdb-videos.service.js.map