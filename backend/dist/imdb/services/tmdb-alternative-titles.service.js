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
var TMDBAlternativeTitlesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBAlternativeTitlesService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBAlternativeTitlesService = TMDBAlternativeTitlesService_1 = class TMDBAlternativeTitlesService {
    logger = new common_1.Logger(TMDBAlternativeTitlesService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async fetchAlternativeTitles(tmdbId, mediaType) {
        try {
            let data;
            if (mediaType === 'movie') {
                data = await this.tmdbClient.movieAlternativeTitles(tmdbId);
            }
            else {
                data = await this.tmdbClient.tvAlternativeTitles(tmdbId);
            }
            this.logger.debug(`Fetched ${mediaType} alternative titles for ID: ${tmdbId}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch alternative titles for ${mediaType} ID: ${tmdbId}`, error);
            throw error;
        }
    }
};
exports.TMDBAlternativeTitlesService = TMDBAlternativeTitlesService;
exports.TMDBAlternativeTitlesService = TMDBAlternativeTitlesService = TMDBAlternativeTitlesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBAlternativeTitlesService);
//# sourceMappingURL=tmdb-alternative-titles.service.js.map