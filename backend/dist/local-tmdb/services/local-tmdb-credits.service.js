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
exports.LocalTmdbCreditsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const local_tmdb_base_service_1 = require("./local-tmdb-base.service");
let LocalTmdbCreditsService = class LocalTmdbCreditsService extends local_tmdb_base_service_1.LocalTmdbBaseService {
    constructor(prisma) {
        super(prisma);
    }
    async getMovieCredits(movieId, language) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                cast: {
                    include: {
                        person: {
                            include: {
                                translations: true,
                            },
                        },
                    },
                    orderBy: {
                        order: 'asc',
                    },
                },
                crew: {
                    include: {
                        person: {
                            include: {
                                translations: true,
                            },
                        },
                    },
                },
            },
        });
        if (!video) {
            return null;
        }
        return {
            id: video.id,
            cast: video.cast?.map((cast) => this.formatPersonForResponse(cast, language)) || [],
            crew: video.crew?.map((crew) => this.formatCrewForResponse(crew, language)) || [],
        };
    }
    async getTvCredits(tvId, language) {
        return this.getMovieCredits(tvId, language);
    }
};
exports.LocalTmdbCreditsService = LocalTmdbCreditsService;
exports.LocalTmdbCreditsService = LocalTmdbCreditsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbCreditsService);
//# sourceMappingURL=local-tmdb-credits.service.js.map