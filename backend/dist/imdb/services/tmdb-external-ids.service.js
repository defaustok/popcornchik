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
var TMDBExternalIdsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBExternalIdsService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBExternalIdsService = TMDBExternalIdsService_1 = class TMDBExternalIdsService {
    logger = new common_1.Logger(TMDBExternalIdsService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async fetchExternalIds(tmdbId, mediaType) {
        try {
            let data;
            if (mediaType === 'movie') {
                data = await this.tmdbClient.movieExternalIds(tmdbId);
            }
            else {
                data = await this.tmdbClient.tvExternalIds(tmdbId);
            }
            this.logger.debug(`Fetched ${mediaType} external IDs for ID: ${tmdbId}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch external IDs for ${mediaType} ID: ${tmdbId}`, error);
            throw error;
        }
    }
};
exports.TMDBExternalIdsService = TMDBExternalIdsService;
exports.TMDBExternalIdsService = TMDBExternalIdsService = TMDBExternalIdsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBExternalIdsService);
//# sourceMappingURL=tmdb-external-ids.service.js.map