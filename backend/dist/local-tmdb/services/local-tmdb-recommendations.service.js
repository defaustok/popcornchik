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
exports.LocalTmdbRecommendationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const language_utils_1 = require("../../common/utils/language.utils");
let LocalTmdbRecommendationsService = class LocalTmdbRecommendationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    formatVideoForRecommendation(video, language, isTvShow = false) {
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
        const translation = video.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
        })?.translation;
        const collectionTranslation = video.collection?.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
        })?.translation;
        const baseFields = {
            adult: video.adult,
            backdrop_path: collectionTranslation?.backdropPath || video.collection?.backdropPath || null,
            genre_ids: video.genres?.map((vg) => vg.genre.id) || [],
            id: video.id,
            original_language: video.originalLanguage,
            overview: translation?.overview || video.overview,
            popularity: video.popularity,
            poster_path: collectionTranslation?.posterPath || video.collection?.posterPath || null,
            vote_average: video.voteAverage,
            vote_count: video.voteCount,
        };
        if (isTvShow) {
            return {
                ...baseFields,
                origin_country: video.originCountry || [],
                original_name: video.originalTitle,
                first_air_date: video.releaseDate,
                name: translation?.title || video.originalTitle,
            };
        }
        else {
            return {
                ...baseFields,
                original_title: video.originalTitle,
                release_date: video.releaseDate,
                title: translation?.title || video.originalTitle,
                video: video.video,
            };
        }
    }
    async getMovieRecommendations(movieId, page = 1, language) {
        const currentMovie = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                genres: true,
            },
        });
        if (!currentMovie) {
            return null;
        }
        const genreIds = currentMovie.genres?.map((g) => g.genreId) || [];
        const similarMovies = await this.prisma.video.findMany({
            where: {
                id: { not: movieId },
                genres: {
                    some: {
                        genreId: { in: genreIds },
                    },
                },
            },
            include: {
                collection: {
                    include: {
                        translations: true,
                    },
                },
                genres: {
                    include: {
                        genre: {
                            include: {
                                translations: true,
                            },
                        },
                    },
                },
                translations: {
                    include: {
                        translation: true,
                    },
                },
            },
            take: 20,
            skip: (page - 1) * 20,
            orderBy: {
                popularity: 'desc',
            },
        });
        const totalResults = await this.prisma.video.count({
            where: {
                id: { not: movieId },
                genres: {
                    some: {
                        genreId: { in: genreIds },
                    },
                },
            },
        });
        return {
            page,
            results: similarMovies.map((movie) => this.formatVideoForRecommendation(movie, language, false)),
            total_pages: Math.ceil(totalResults / 20),
            total_results: totalResults,
        };
    }
    async getTvRecommendations(tvId, page = 1, language) {
        const currentTvShow = await this.prisma.video.findUnique({
            where: { id: tvId },
            include: {
                genres: true,
            },
        });
        if (!currentTvShow) {
            return null;
        }
        const genreIds = currentTvShow.genres?.map((g) => g.genreId) || [];
        const similarTvShows = await this.prisma.video.findMany({
            where: {
                id: { not: tvId },
                genres: {
                    some: {
                        genreId: { in: genreIds },
                    },
                },
            },
            include: {
                collection: {
                    include: {
                        translations: true,
                    },
                },
                genres: {
                    include: {
                        genre: {
                            include: {
                                translations: true,
                            },
                        },
                    },
                },
                translations: {
                    include: {
                        translation: true,
                    },
                },
            },
            take: 20,
            skip: (page - 1) * 20,
            orderBy: {
                popularity: 'desc',
            },
        });
        const totalResults = await this.prisma.video.count({
            where: {
                id: { not: tvId },
                genres: {
                    some: {
                        genreId: { in: genreIds },
                    },
                },
            },
        });
        return {
            page,
            results: similarTvShows.map((tvShow) => this.formatVideoForRecommendation(tvShow, language, true)),
            total_pages: Math.ceil(totalResults / 20),
            total_results: totalResults,
        };
    }
};
exports.LocalTmdbRecommendationsService = LocalTmdbRecommendationsService;
exports.LocalTmdbRecommendationsService = LocalTmdbRecommendationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbRecommendationsService);
//# sourceMappingURL=local-tmdb-recommendations.service.js.map