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
var TMDBWatchProvidersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBWatchProvidersService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBWatchProvidersService = TMDBWatchProvidersService_1 = class TMDBWatchProvidersService {
    logger = new common_1.Logger(TMDBWatchProvidersService_1.name);
    tmdbClient;
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async fetchWatchProviders(tmdbId, mediaType) {
        try {
            let data;
            if (mediaType === 'movie') {
                data = await this.tmdbClient.movieWatchProviders(tmdbId);
            }
            else {
                data = await this.tmdbClient.tvWatchProviders(tmdbId);
            }
            this.logger.debug(`Fetched ${mediaType} watch providers for ID: ${tmdbId}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch watch providers for ${mediaType} ID: ${tmdbId}`, error);
            throw error;
        }
    }
};
exports.TMDBWatchProvidersService = TMDBWatchProvidersService;
exports.TMDBWatchProvidersService = TMDBWatchProvidersService = TMDBWatchProvidersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBWatchProvidersService);
//# sourceMappingURL=tmdb-watch-providers.service.js.map