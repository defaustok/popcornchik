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
exports.LocalTmdbTrendingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const language_utils_1 = require("../../common/utils/language.utils");
let LocalTmdbTrendingService = class LocalTmdbTrendingService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    formatVideoForList(video, language) {
        let iso6391;
        let iso31661;
        if (language) {
            const normalizedLanguage = (0, language_utils_1.normalizeLanguageCode)(language);
            if ((0, language_utils_1.isUkrainianLanguageCode)(normalizedLanguage)) {
                iso6391 = 'uk';
                iso31661 = 'UK';
            }
            else {
                const [lang, region] = normalizedLanguage.split('-');
                iso6391 = lang;
                iso31661 = region;
            }
        }
        const collectionTranslation = video.collection?.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
        });
        const translation = video.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
        })?.translation;
        return {
            adult: video.adult,
            backdrop_path: translation?.backdropPath || collectionTranslation?.backdropPath || video.collection?.backdropPath || video.backdropPath || null,
            genre_ids: video.genres?.map((vg) => vg.genre.id) || [],
            id: video.id,
            original_language: video.originalLanguage,
            original_title: video.originalTitle,
            overview: translation?.overview || video.overview,
            popularity: video.popularity,
            poster_path: translation?.posterPath || collectionTranslation?.posterPath || video.collection?.posterPath || video.posterPath || null,
            release_date: video.releaseDate,
            title: translation?.title || video.originalTitle,
            video: video.video,
            vote_average: video.voteAverage,
            vote_count: video.voteCount,
            media_type: 'movie',
        };
    }
    async getTrendingMovies(timeWindow, page = 1, language) {
        const limit = 20;
        const offset = (page - 1) * limit;
        let startDate;
        const now = new Date();
        if (timeWindow === 'day') {
            startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        }
        else if (timeWindow === 'week') {
            startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        }
        else {
            startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        }
        const totalCount = await this.prisma.video.count({
            where: {
                mediaType: 'movie',
                createdAt: {
                    gte: startDate,
                },
            },
        });
        const videos = await this.prisma.video.findMany({
            where: {
                mediaType: 'movie',
                createdAt: {
                    gte: startDate,
                },
            },
            orderBy: {
                popularity: 'desc',
            },
            skip: offset,
            take: limit,
            include: {
                genres: {
                    include: {
                        genre: true,
                    },
                },
                collection: {
                    include: {
                        translations: true,
                    },
                },
                translations: {
                    include: {
                        translation: true,
                    },
                },
            },
        });
        const totalPages = Math.ceil(totalCount / limit);
        return {
            page,
            results: videos.map(video => this.formatVideoForList(video, language)),
            total_pages: totalPages,
            total_results: totalCount,
        };
    }
};
exports.LocalTmdbTrendingService = LocalTmdbTrendingService;
exports.LocalTmdbTrendingService = LocalTmdbTrendingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbTrendingService);
//# sourceMappingURL=local-tmdb-trending.service.js.map