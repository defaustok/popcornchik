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
exports.LocalTmdbReleaseDatesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
let LocalTmdbReleaseDatesService = class LocalTmdbReleaseDatesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMovieReleaseDates(movieId) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                releaseDates: true,
            },
        });
        if (!video) {
            return null;
        }
        return {
            id: video.id,
            results: video.releaseDates?.map((releaseDate) => ({
                iso_3166_1: releaseDate.country,
                release_dates: [
                    {
                        certification: '',
                        iso_639_1: null,
                        note: releaseDate.note,
                        release_date: releaseDate.releaseDate,
                        type: releaseDate.type,
                    },
                ],
            })) || [],
        };
    }
    async getTvReleaseDates(tvId) {
        return this.getMovieReleaseDates(tvId);
    }
};
exports.LocalTmdbReleaseDatesService = LocalTmdbReleaseDatesService;
exports.LocalTmdbReleaseDatesService = LocalTmdbReleaseDatesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbReleaseDatesService);
//# sourceMappingURL=local-tmdb-release-dates.service.js.map