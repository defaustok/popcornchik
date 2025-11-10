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
exports.LocalTmdbAlternativeTitlesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
let LocalTmdbAlternativeTitlesService = class LocalTmdbAlternativeTitlesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMovieAlternativeTitles(movieId, country) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                alternativeTitles: {
                    where: country ? { iso3166: country } : {},
                },
            },
        });
        if (!video) {
            return null;
        }
        return {
            id: video.id,
            results: video.alternativeTitles?.map((title) => ({
                iso_3166_1: title.iso3166,
                title: title.title,
                type: title.type,
            })) || [],
        };
    }
    async getTvAlternativeTitles(tvId, country) {
        return this.getMovieAlternativeTitles(tvId, country);
    }
};
exports.LocalTmdbAlternativeTitlesService = LocalTmdbAlternativeTitlesService;
exports.LocalTmdbAlternativeTitlesService = LocalTmdbAlternativeTitlesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbAlternativeTitlesService);
//# sourceMappingURL=local-tmdb-alternative-titles.service.js.map