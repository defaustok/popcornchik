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
exports.LocalTmdbListsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const local_tmdb_base_service_1 = require("./local-tmdb-base.service");
let LocalTmdbListsService = class LocalTmdbListsService extends local_tmdb_base_service_1.LocalTmdbBaseService {
    constructor(prisma) {
        super(prisma);
    }
    formatVideoForList(video, language) {
        const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language || '');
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
    async getMovieLists(movieId, page = 1, language) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                lists: {
                    include: {
                        list: {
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
        const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language || '');
        const allLists = video.lists || [];
        const formattedLists = allLists.map((videoList) => {
            const list = videoList.list;
            const translation = list.translations?.find((t) => t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661));
            const fallbackTranslation = !translation ? list.translations?.find((t) => t.iso6391 === iso6391) : null;
            const finalTranslation = translation || fallbackTranslation;
            return {
                description: finalTranslation?.description || list.description,
                favorite_count: list.favoriteCount,
                id: list.tmdbId,
                item_count: list.itemCount,
                iso_639_1: list.iso6391,
                list_type: list.listType,
                name: finalTranslation?.name || list.name,
                poster_path: list.posterPath,
            };
        });
        const totalResults = formattedLists.length;
        const totalPages = Math.ceil(totalResults / 20);
        const startIndex = (page - 1) * 20;
        const endIndex = startIndex + 20;
        const paginatedResults = formattedLists.slice(startIndex, endIndex);
        return {
            id: movieId,
            page,
            results: paginatedResults,
            total_pages: totalPages,
            total_results: totalResults,
        };
    }
    async getTvLists(tvId, page = 1, language) {
        return this.getMovieLists(tvId, page, language);
    }
};
exports.LocalTmdbListsService = LocalTmdbListsService;
exports.LocalTmdbListsService = LocalTmdbListsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbListsService);
//# sourceMappingURL=local-tmdb-lists.service.js.map