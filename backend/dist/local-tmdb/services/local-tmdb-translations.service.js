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
exports.LocalTmdbTranslationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
let LocalTmdbTranslationsService = class LocalTmdbTranslationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMovieTranslations(movieId) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                translations: {
                    include: {
                        translation: true,
                    },
                },
            },
        });
        if (!video) {
            return null;
        }
        return {
            id: video.id,
            translations: video.translations?.map((translation) => ({
                iso_3166_1: translation.translation.iso31661,
                iso_639_1: translation.translation.iso6391,
                name: translation.translation.name,
                english_name: translation.translation.englishName,
                data: {
                    homepage: translation.translation.homepage,
                    overview: translation.translation.overview,
                    runtime: translation.translation.runtime,
                    tagline: translation.translation.tagline,
                    title: translation.translation.title,
                },
            })) || [],
        };
    }
    async getTvTranslations(tvId) {
        return this.getMovieTranslations(tvId);
    }
};
exports.LocalTmdbTranslationsService = LocalTmdbTranslationsService;
exports.LocalTmdbTranslationsService = LocalTmdbTranslationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbTranslationsService);
//# sourceMappingURL=local-tmdb-translations.service.js.map