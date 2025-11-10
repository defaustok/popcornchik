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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalTmdbGenreService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const language_utils_1 = require("../../common/utils/language.utils");
let LocalTmdbGenreService = class LocalTmdbGenreService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMovieGenres(language = 'en-US') {
        const normalizedLanguage = (0, language_utils_1.normalizeLanguageCode)(language);
        let iso6391;
        let iso31661;
        if ((0, language_utils_1.isUkrainianLanguageCode)(normalizedLanguage)) {
            iso6391 = 'uk';
            iso31661 = 'UK';
        }
        else {
            const [lang, region] = normalizedLanguage.split('-');
            iso6391 = lang;
            iso31661 = region || 'US';
        }
        const genres = await this.prisma.genre.findMany({
            include: {
                translations: {
                    where: {
                        iso6391,
                        iso31661,
                    },
                    take: 1,
                },
            },
            orderBy: {
                id: 'asc',
            },
        });
        return {
            genres: genres.map(genre => ({
                id: genre.id,
                name: genre.translations[0]?.name || `Genre ${genre.id}`,
            })),
        };
    }
    async getTvGenres(language = 'en-US') {
        const normalizedLanguage = (0, language_utils_1.normalizeLanguageCode)(language);
        let iso6391;
        let iso31661;
        if ((0, language_utils_1.isUkrainianLanguageCode)(normalizedLanguage)) {
            iso6391 = 'uk';
            iso31661 = 'UK';
        }
        else {
            const [lang, region] = normalizedLanguage.split('-');
            iso6391 = lang;
            iso31661 = region || 'US';
        }
        const genres = await this.prisma.genre.findMany({
            include: {
                translations: {
                    where: {
                        iso6391,
                        iso31661,
                    },
                    take: 1,
                },
            },
            orderBy: {
                id: 'asc',
            },
        });
        return {
            genres: genres.map(genre => ({
                id: genre.id,
                name: genre.translations[0]?.name || `Genre ${genre.id}`,
            })),
        };
    }
};
exports.LocalTmdbGenreService = LocalTmdbGenreService;
exports.LocalTmdbGenreService = LocalTmdbGenreService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbGenreService);
//# sourceMappingURL=local-tmdb-genre.service.js.map