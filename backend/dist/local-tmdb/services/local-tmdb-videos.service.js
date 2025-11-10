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
exports.LocalTmdbVideosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const local_tmdb_base_service_1 = require("./local-tmdb-base.service");
let LocalTmdbVideosService = class LocalTmdbVideosService extends local_tmdb_base_service_1.LocalTmdbBaseService {
    constructor(prisma) {
        super(prisma);
    }
    async getMovieVideos(movieId, language) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                videos: {
                    orderBy: {
                        publishedAt: 'desc',
                    },
                },
            },
        });
        if (!video) {
            return null;
        }
        const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language || '');
        let filteredVideos = video.videos || [];
        if (iso6391) {
            if (iso6391 === 'uk') {
                let ukrainianVideos = filteredVideos.filter((v) => v.iso6391 === 'uk');
                if (iso31661 && ukrainianVideos.length > 0) {
                    const exactRegionMatch = ukrainianVideos.filter((v) => v.iso31661 === iso31661);
                    if (exactRegionMatch.length > 0) {
                        filteredVideos = exactRegionMatch;
                    }
                    else {
                        const uaVideos = ukrainianVideos.filter((v) => v.iso31661 === 'UA');
                        if (uaVideos.length > 0) {
                            filteredVideos = uaVideos;
                        }
                        else {
                            filteredVideos = ukrainianVideos;
                        }
                    }
                }
                else {
                    filteredVideos = ukrainianVideos;
                }
            }
            else {
                filteredVideos = filteredVideos.filter((v) => v.iso6391 === iso6391);
                if (iso31661) {
                    filteredVideos = filteredVideos.filter((v) => v.iso31661 === iso31661);
                }
            }
        }
        return {
            id: video.id,
            results: filteredVideos.map((video) => this.formatVideoForMediaResponse(video)) || [],
        };
    }
    async getTvVideos(tvId, language) {
        return this.getMovieVideos(tvId, language);
    }
};
exports.LocalTmdbVideosService = LocalTmdbVideosService;
exports.LocalTmdbVideosService = LocalTmdbVideosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbVideosService);
//# sourceMappingURL=local-tmdb-videos.service.js.map