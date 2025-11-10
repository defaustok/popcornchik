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
exports.LocalTmdbLatestService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const language_utils_1 = require("../../common/utils/language.utils");
let LocalTmdbLatestService = class LocalTmdbLatestService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    formatVideoForLatest(video, language) {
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
            return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
        });
        const collectionTranslation = video.collection?.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
        });
        return {
            adult: video.adult,
            backdrop_path: video.collection?.backdropPath || null,
            belongs_to_collection: video.collection ? {
                id: video.collection.id,
                name: collectionTranslation?.name || video.collection.name,
                poster_path: collectionTranslation?.posterPath || video.collection.posterPath,
                backdrop_path: collectionTranslation?.backdropPath || video.collection.backdropPath,
            } : null,
            budget: video.budget || 0,
            genres: video.genres?.map((vg) => {
                let genreTranslation = vg.genre.translations?.find((t) => {
                    if (!iso6391)
                        return false;
                    return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
                });
                if (!genreTranslation && iso6391 === 'uk' && iso31661 === 'UA') {
                    genreTranslation = vg.genre.translations?.find((t) => {
                        return t.iso6391 === 'uk' && t.iso31661 === 'GB';
                    });
                }
                if (!genreTranslation && iso6391 === 'en') {
                    genreTranslation = vg.genre.translations?.find((t) => {
                        return t.iso6391 === 'en' && t.iso31661 === 'US';
                    });
                }
                return {
                    id: vg.genre.id,
                    name: genreTranslation?.name || vg.genre.name,
                };
            }) || [],
            homepage: video.homepage,
            id: video.id,
            imdb_id: video.imdbId,
            original_language: video.originalLanguage,
            original_title: video.originalTitle,
            overview: translation?.overview || video.overview,
            popularity: video.popularity,
            poster_path: video.collection?.posterPath || null,
            production_companies: video.companies?.map((company) => ({
                id: company.company.id,
                logo_path: null,
                name: company.company.name,
                origin_country: null,
            })) || [],
            production_countries: video.countries?.map((country) => ({
                iso_3166_1: country.country.iso31661,
                name: country.country.name,
            })) || [],
            release_date: video.releaseDate,
            revenue: video.revenue || 0,
            runtime: video.runtime,
            spoken_languages: video.languages?.map((language) => ({
                english_name: language.language.englishName,
                iso_639_1: language.language.iso6391,
                name: language.language.name,
            })) || [],
            status: video.status,
            tagline: translation?.tagline || video.tagline,
            title: translation?.title || video.originalTitle,
            video: video.video,
            vote_average: video.voteAverage,
            vote_count: video.voteCount,
        };
    }
    async getLatestMovie(language) {
        const latestMovie = await this.prisma.video.findFirst({
            where: {
                mediaType: 'movie',
            },
            orderBy: {
                createdAt: 'desc',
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
                companies: {
                    include: {
                        company: true,
                    },
                },
                countries: {
                    include: {
                        country: true,
                    },
                },
                languages: {
                    include: {
                        language: true,
                    },
                },
                translations: {
                    include: {
                        translation: true,
                    },
                },
            },
        });
        if (!latestMovie) {
            return null;
        }
        return this.formatVideoForLatest(latestMovie, language);
    }
    async getLatestTvShow(language) {
        const latestTvShow = await this.prisma.video.findFirst({
            where: {
                mediaType: 'tv',
            },
            orderBy: {
                createdAt: 'desc',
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
                companies: {
                    include: {
                        company: true,
                    },
                },
                countries: {
                    include: {
                        country: true,
                    },
                },
                languages: {
                    include: {
                        language: true,
                    },
                },
                translations: {
                    include: {
                        translation: true,
                    },
                },
            },
        });
        if (!latestTvShow) {
            return null;
        }
        return this.formatVideoForLatest(latestTvShow, language);
    }
};
exports.LocalTmdbLatestService = LocalTmdbLatestService;
exports.LocalTmdbLatestService = LocalTmdbLatestService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbLatestService);
//# sourceMappingURL=local-tmdb-latest.service.js.map