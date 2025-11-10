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
exports.LocalTmdbExternalIdsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
let LocalTmdbExternalIdsService = class LocalTmdbExternalIdsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMovieExternalIds(movieId) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                companies: {
                    include: {
                        company: true,
                    },
                },
            },
        });
        if (!video) {
            return null;
        }
        const imdbIds = video.companies
            ?.filter((company) => company.company.imdbId)
            .map((company) => company.company.imdbId) || [];
        return {
            id: video.id,
            imdb_id: video.imdbId,
            facebook_id: null,
            instagram_id: null,
            twitter_id: null,
            wikidata_id: null,
        };
    }
    async getTvExternalIds(tvId) {
        return this.getMovieExternalIds(tvId);
    }
};
exports.LocalTmdbExternalIdsService = LocalTmdbExternalIdsService;
exports.LocalTmdbExternalIdsService = LocalTmdbExternalIdsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbExternalIdsService);
//# sourceMappingURL=local-tmdb-external-ids.service.js.map