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
exports.LocalTmdbTvService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const language_utils_1 = require("../../common/utils/language.utils");
let LocalTmdbTvService = class LocalTmdbTvService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    formatTvShowForList(tv, language) {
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
        const collectionTranslation = tv.collection?.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
        });
        const translation = tv.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
        })?.translation;
        return {
            adult: tv.adult,
            backdrop_path: translation?.backdropPath || collectionTranslation?.backdropPath || tv.collection?.backdropPath || tv.backdropPath || null,
            genre_ids: tv.genres?.map((vg) => vg.genre.id) || [],
            id: tv.id,
            original_language: tv.originalLanguage,
            original_name: tv.originalTitle,
            overview: translation?.overview || tv.overview,
            popularity: tv.popularity,
            poster_path: translation?.posterPath || collectionTranslation?.posterPath || tv.collection?.posterPath || tv.posterPath || null,
            first_air_date: tv.releaseDate,
            name: translation?.title || tv.originalTitle,
            video: tv.video,
            vote_average: tv.voteAverage,
            vote_count: tv.voteCount,
            media_type: 'tv',
        };
    }
    async getPopularTvShows(page = 1, language, region) {
        const limit = 20;
        const offset = (page - 1) * limit;
        const totalCount = await this.prisma.video.count({
            where: { mediaType: 'tv' },
        });
        const shows = await this.prisma.video.findMany({
            where: { mediaType: 'tv' },
            orderBy: { popularity: 'desc' },
            skip: offset,
            take: limit,
            include: {
                genres: { include: { genre: true } },
                collection: { include: { translations: true } },
                translations: { include: { translation: true } },
            },
        });
        const totalPages = Math.ceil(totalCount / limit);
        return {
            page,
            results: shows.map(show => this.formatTvShowForList(show, language)),
            total_pages: totalPages,
            total_results: totalCount,
        };
    }
    async getTopRatedTvShows(page = 1, language, region) {
        const limit = 20;
        const offset = (page - 1) * limit;
        const totalCount = await this.prisma.video.count({
            where: { mediaType: 'tv' },
        });
        const shows = await this.prisma.video.findMany({
            where: { mediaType: 'tv' },
            orderBy: { voteAverage: 'desc' },
            skip: offset,
            take: limit,
            include: {
                genres: { include: { genre: true } },
                collection: { include: { translations: true } },
                translations: { include: { translation: true } },
            },
        });
        const totalPages = Math.ceil(totalCount / limit);
        return {
            page,
            results: shows.map(show => this.formatTvShowForList(show, language)),
            total_pages: totalPages,
            total_results: totalCount,
        };
    }
    async getTrendingTvShows(timeWindow = 'day', page = 1, language) {
        const limit = 20;
        const offset = (page - 1) * limit;
        const timeWindowMs = timeWindow === 'day' ? 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000;
        const timeAgo = new Date(Date.now() - timeWindowMs);
        const totalCount = await this.prisma.video.count({
            where: { mediaType: 'tv', createdAt: { gte: timeAgo } },
        });
        const shows = await this.prisma.video.findMany({
            where: { mediaType: 'tv', createdAt: { gte: timeAgo } },
            orderBy: { popularity: 'desc' },
            skip: offset,
            take: limit,
            include: {
                genres: { include: { genre: true } },
                collection: { include: { translations: true } },
                translations: { include: { translation: true } },
            },
        });
        const totalPages = Math.ceil(totalCount / limit);
        return {
            page,
            results: shows.map(show => this.formatTvShowForList(show, language)),
            total_pages: totalPages,
            total_results: totalCount,
        };
    }
};
exports.LocalTmdbTvService = LocalTmdbTvService;
exports.LocalTmdbTvService = LocalTmdbTvService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbTvService);
//# sourceMappingURL=local-tmdb-tv.service.js.map