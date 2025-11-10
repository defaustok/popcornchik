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
var TMDBCreditsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBCreditsService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_client_1 = require("../tmdb-client");
let TMDBCreditsService = TMDBCreditsService_1 = class TMDBCreditsService {
    logger = new common_1.Logger(TMDBCreditsService_1.name);
    tmdbClient;
    languages = ['ru-RU', 'uk-UK', 'en-US'];
    constructor() {
        this.tmdbClient = (0, tmdb_client_1.getTmdbClient)();
    }
    async fetchMultiLanguageCredits(tmdbId, mediaType) {
        const credits = {};
        const fetchPromises = this.languages.map(async (language) => {
            try {
                const langCode = language.split('-')[0];
                let data;
                if (mediaType === 'movie') {
                    data = await this.tmdbClient.movieCredits({
                        id: tmdbId,
                        language: langCode,
                    });
                }
                else {
                    data = await this.tmdbClient.tvCredits({
                        id: tmdbId,
                        language: langCode,
                    });
                }
                credits[language] = data;
                this.logger.debug(`Fetched ${mediaType} credits for language ${language}`);
            }
            catch (error) {
                this.logger.error(`Failed to fetch ${mediaType} credits for language ${language}:`, error);
                if (language !== 'en-US' && credits['en-US']) {
                    credits[language] = credits['en-US'];
                }
            }
        });
        await Promise.all(fetchPromises);
        return credits;
    }
    async fetchCredits(tmdbId, mediaType, language = 'en-US') {
        try {
            const langCode = language.split('-')[0];
            let data;
            if (mediaType === 'movie') {
                data = await this.tmdbClient.movieCredits({
                    id: tmdbId,
                    language: langCode,
                });
            }
            else {
                data = await this.tmdbClient.tvCredits({
                    id: tmdbId,
                    language: langCode,
                });
            }
            this.logger.debug(`Fetched ${mediaType} credits for language ${language}`);
            return data;
        }
        catch (error) {
            this.logger.error(`Failed to fetch ${mediaType} credits for language ${language}:`, error);
            throw error;
        }
    }
};
exports.TMDBCreditsService = TMDBCreditsService;
exports.TMDBCreditsService = TMDBCreditsService = TMDBCreditsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TMDBCreditsService);
//# sourceMappingURL=tmdb-credits.service.js.map