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
exports.LocalTmdbPersonService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
let LocalTmdbPersonService = class LocalTmdbPersonService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getPersonDetails(personId, language = 'en-US') {
        const person = await this.prisma.person.findUnique({
            where: { id: personId },
            include: {
                translations: {
                    where: {
                        iso6391: language.split('-')[0],
                        iso31661: language.split('-')[1] || 'US',
                    },
                    take: 1,
                },
            },
        });
        if (!person) {
            return null;
        }
        const translation = person.translations[0] || {
            name: null,
            biography: null,
            iso6391: 'en',
            iso31661: 'US',
        };
        return {
            id: person.id,
            name: translation.name || `Person ${person.id}`,
            biography: translation.biography,
            birthday: person.birthday,
            deathday: person.deathday,
            place_of_birth: person.birthplace,
            imdb_id: person.imdbId,
            popularity: person.popularity,
            profile_path: person.profilePath,
        };
    }
    async getPersonCombinedCredits(personId, language = 'en-US') {
        const person = await this.prisma.person.findUnique({
            where: { id: personId },
            include: {
                cast: {
                    include: {
                        video: {
                            include: {
                                genres: true,
                                translations: {
                                    include: {
                                        translation: true,
                                    },
                                },
                            },
                        },
                    },
                    orderBy: {
                        order: 'asc',
                    },
                },
                crew: {
                    include: {
                        video: {
                            include: {
                                genres: true,
                                translations: {
                                    include: {
                                        translation: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });
        if (!person) {
            return null;
        }
        const cast = person.cast.map((cast) => {
            const translation = cast.video.translations.find((t) => t.translation?.iso6391 === language.split('-')[0] &&
                t.translation?.iso31661 === (language.split('-')[1] || 'US'))?.translation;
            return {
                adult: cast.video.adult,
                backdrop_path: cast.video.backdropPath,
                genre_ids: cast.video.genres.map((g) => g.genreId),
                id: cast.video.id,
                original_language: cast.video.originalLanguage,
                original_title: cast.video.originalTitle,
                overview: translation?.overview || cast.video.overview,
                popularity: cast.video.popularity,
                poster_path: cast.video.posterPath,
                release_date: cast.video.releaseDate,
                title: translation?.title || cast.video.title,
                video: cast.video.video,
                vote_average: cast.video.voteAverage,
                vote_count: cast.video.voteCount,
                character: cast.character,
                credit_id: cast.creditId,
                order: cast.order,
                media_type: cast.video.mediaType === 'movie' ? 'movie' : 'tv',
            };
        });
        const crew = person.crew.map((crew) => {
            const translation = crew.video.translations.find((t) => t.translation?.iso6391 === language.split('-')[0] &&
                t.translation?.iso31661 === (language.split('-')[1] || 'US'))?.translation;
            return {
                adult: crew.video.adult,
                backdrop_path: crew.video.backdropPath,
                genre_ids: crew.video.genres.map((g) => g.genreId),
                id: crew.video.id,
                original_language: crew.video.originalLanguage,
                original_title: crew.video.originalTitle,
                overview: translation?.overview || crew.video.overview,
                popularity: crew.video.popularity,
                poster_path: crew.video.posterPath,
                release_date: crew.video.releaseDate,
                title: translation?.title || crew.video.title,
                video: crew.video.video,
                vote_average: crew.video.voteAverage,
                vote_count: crew.video.voteCount,
                credit_id: crew.creditId,
                department: crew.department,
                job: crew.job,
                media_type: crew.video.mediaType === 'movie' ? 'movie' : 'tv',
            };
        });
        return {
            id: person.id,
            cast,
            crew,
        };
    }
    async getPersonMovieCredits(personId, language = 'en-US') {
        const person = await this.prisma.person.findUnique({
            where: { id: personId },
            include: {
                cast: {
                    where: {
                        video: {
                            mediaType: 'movie',
                        },
                    },
                    include: {
                        video: {
                            include: {
                                genres: true,
                                translations: {
                                    include: {
                                        translation: true,
                                    },
                                },
                            },
                        },
                    },
                    orderBy: {
                        order: 'asc',
                    },
                },
                crew: {
                    where: {
                        video: {
                            mediaType: 'movie',
                        },
                    },
                    include: {
                        video: {
                            include: {
                                genres: true,
                                translations: {
                                    include: {
                                        translation: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });
        if (!person) {
            return null;
        }
        const cast = person.cast.map((cast) => {
            const translation = cast.video.translations.find((t) => t.translation?.iso6391 === language.split('-')[0] &&
                t.translation?.iso31661 === (language.split('-')[1] || 'US'))?.translation;
            return {
                adult: cast.video.adult,
                backdrop_path: cast.video.backdropPath,
                genre_ids: cast.video.genres.map((g) => g.genreId),
                id: cast.video.id,
                original_language: cast.video.originalLanguage,
                original_title: cast.video.originalTitle,
                overview: translation?.overview || cast.video.overview,
                popularity: cast.video.popularity,
                poster_path: cast.video.posterPath,
                release_date: cast.video.releaseDate,
                title: translation?.title || cast.video.originalTitle,
                video: cast.video.video,
                vote_average: cast.video.voteAverage,
                vote_count: cast.video.voteCount,
                character: cast.character,
                credit_id: cast.creditId,
                order: cast.order,
            };
        });
        const crew = person.crew.map((crew) => {
            const translation = crew.video.translations.find((t) => t.translation?.iso6391 === language.split('-')[0] &&
                t.translation?.iso31661 === (language.split('-')[1] || 'US'))?.translation;
            return {
                adult: crew.video.adult,
                backdrop_path: crew.video.backdropPath,
                genre_ids: crew.video.genres.map((g) => g.genreId),
                id: crew.video.id,
                original_language: crew.video.originalLanguage,
                original_title: crew.video.originalTitle,
                overview: translation?.overview || crew.video.overview,
                popularity: crew.video.popularity,
                poster_path: crew.video.posterPath,
                release_date: crew.video.releaseDate,
                title: translation?.title || crew.video.originalTitle,
                video: crew.video.video,
                vote_average: crew.video.voteAverage,
                vote_count: crew.video.voteCount,
                credit_id: crew.creditId,
                department: crew.department,
                job: crew.job,
            };
        });
        return {
            id: person.id,
            cast,
            crew,
        };
    }
    async getPersonTvCredits(personId, language = 'en-US') {
        const person = await this.prisma.person.findUnique({
            where: { id: personId },
            include: {
                cast: {
                    where: {
                        video: {
                            mediaType: 'tv',
                        },
                    },
                    include: {
                        video: {
                            include: {
                                genres: true,
                                translations: {
                                    include: {
                                        translation: true,
                                    },
                                },
                            },
                        },
                    },
                    orderBy: {
                        order: 'asc',
                    },
                },
                crew: {
                    where: {
                        video: {
                            mediaType: 'tv',
                        },
                    },
                    include: {
                        video: {
                            include: {
                                genres: true,
                                translations: {
                                    include: {
                                        translation: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });
        if (!person) {
            return null;
        }
        const cast = person.cast.map((cast) => {
            const translation = cast.video.translations.find((t) => t.translation?.iso6391 === language.split('-')[0] &&
                t.translation?.iso31661 === (language.split('-')[1] || 'US'))?.translation;
            return {
                adult: cast.video.adult,
                backdrop_path: cast.video.backdropPath,
                genre_ids: cast.video.genres.map((g) => g.genreId),
                id: cast.video.id,
                original_language: cast.video.originalLanguage,
                original_name: cast.video.originalTitle,
                overview: translation?.overview || cast.video.overview,
                popularity: cast.video.popularity,
                poster_path: cast.video.posterPath,
                first_air_date: cast.video.releaseDate,
                name: translation?.name || cast.video.originalTitle,
                vote_average: cast.video.voteAverage,
                vote_count: cast.video.voteCount,
                character: cast.character,
                credit_id: cast.creditId,
                episode_count: cast.order,
            };
        });
        const crew = person.crew.map((crew) => {
            const translation = crew.video.translations.find((t) => t.translation?.iso6391 === language.split('-')[0] &&
                t.translation?.iso31661 === (language.split('-')[1] || 'US'))?.translation;
            return {
                adult: crew.video.adult,
                backdrop_path: crew.video.backdropPath,
                genre_ids: crew.video.genres.map((g) => g.genreId),
                id: crew.video.id,
                original_language: crew.video.originalLanguage,
                original_name: crew.video.originalTitle,
                overview: translation?.overview || crew.video.overview,
                popularity: crew.video.popularity,
                poster_path: crew.video.posterPath,
                first_air_date: crew.video.releaseDate,
                name: translation?.name || crew.video.originalTitle,
                vote_average: crew.video.voteAverage,
                vote_count: crew.video.voteCount,
                credit_id: crew.creditId,
                department: crew.department,
                episode_count: crew.order,
                job: crew.job,
            };
        });
        return {
            id: person.id,
            cast,
            crew,
        };
    }
    async getPersonImages(personId) {
        const person = await this.prisma.person.findUnique({
            where: { id: personId },
            select: {
                id: true,
                profilePath: true,
            },
        });
        if (!person) {
            return null;
        }
        const profiles = person.profilePath ? [{
                aspect_ratio: 0.67,
                height: 2048,
                iso_639_1: null,
                file_path: person.profilePath,
                vote_average: 5.5,
                vote_count: 10,
                width: 1365,
            }] : [];
        return {
            id: person.id,
            profiles,
        };
    }
    async getPersonExternalIds(personId) {
        const person = await this.prisma.person.findUnique({
            where: { id: personId },
            select: {
                id: true,
                imdbId: true,
            },
        });
        if (!person) {
            return null;
        }
        return {
            id: person.id,
            imdb_id: person.imdbId,
            facebook_id: null,
            instagram_id: null,
            twitter_id: null,
            wikidata_id: null,
        };
    }
};
exports.LocalTmdbPersonService = LocalTmdbPersonService;
exports.LocalTmdbPersonService = LocalTmdbPersonService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbPersonService);
//# sourceMappingURL=local-tmdb-person.service.js.map