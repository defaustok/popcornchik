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
exports.LocalTmdbAccountService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
let LocalTmdbAccountService = class LocalTmdbAccountService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    formatVideoForAccount(video, language) {
        let iso6391;
        let iso31661;
        if (language) {
            const [lang, region] = language.split('-');
            iso6391 = lang;
            iso31661 = region;
        }
        const collectionTranslation = video.collection?.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
        });
        return {
            adult: video.adult,
            backdrop_path: collectionTranslation?.backdropPath || video.collection?.backdropPath || null,
            genre_ids: video.genres?.map((vg) => vg.genre.id) || [],
            id: video.id,
            original_language: video.originalLanguage,
            original_title: video.originalTitle,
            overview: video.translations?.[0]?.overview || video.overview,
            popularity: video.popularity,
            poster_path: collectionTranslation?.posterPath || video.collection?.posterPath || null,
            release_date: video.releaseDate,
            title: video.translations?.[0]?.title || video.originalTitle,
            video: video.video,
            vote_average: video.voteAverage,
            vote_count: video.voteCount,
        };
    }
    async getAccountDetails(sessionId) {
        return {
            avatar: {
                gravatar: {
                    hash: 'c9e9fc152a781043f6a6e36e6b738d4e',
                },
                tmdb: {
                    avatar_path: null,
                },
            },
            id: 1,
            iso_639_1: 'en',
            iso_3166_1: 'US',
            name: 'Guest User',
            include_adult: false,
            username: 'guest',
        };
    }
    async getFavoriteMovies(accountId, page = 1, language) {
        return {
            page,
            results: [],
            total_pages: 0,
            total_results: 0,
        };
    }
    async getFavoriteTvShows(accountId, page = 1, language) {
        return {
            page,
            results: [],
            total_pages: 0,
            total_results: 0,
        };
    }
    async getWatchlistMovies(accountId, page = 1, language) {
        return {
            page,
            results: [],
            total_pages: 0,
            total_results: 0,
        };
    }
    async getWatchlistTvShows(accountId, page = 1, language) {
        return {
            page,
            results: [],
            total_pages: 0,
            total_results: 0,
        };
    }
    async getRatedMovies(accountId, page = 1, language) {
        return {
            page,
            results: [],
            total_pages: 0,
            total_results: 0,
        };
    }
    async getRatedTvShows(accountId, page = 1, language) {
        return {
            page,
            results: [],
            total_pages: 0,
            total_results: 0,
        };
    }
};
exports.LocalTmdbAccountService = LocalTmdbAccountService;
exports.LocalTmdbAccountService = LocalTmdbAccountService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbAccountService);
//# sourceMappingURL=local-tmdb-account.service.js.map