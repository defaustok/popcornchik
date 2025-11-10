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
exports.LocalTmdbCollectionService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const language_utils_1 = require("../../common/utils/language.utils");
let LocalTmdbCollectionService = class LocalTmdbCollectionService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCollectionDetails(collectionId, language = 'en-US') {
        const collection = await this.prisma.collection.findUnique({
            where: { id: collectionId },
            include: {
                translations: true,
                parts: {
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
                        orderIndex: 'asc',
                    },
                },
            },
        });
        if (!collection) {
            return null;
        }
        const normalizedLanguage = (0, language_utils_1.normalizeLanguageCode)(language);
        let iso6391;
        let iso31661;
        if ((0, language_utils_1.isUkrainianLanguageCode)(normalizedLanguage)) {
            iso6391 = 'uk';
            iso31661 = 'UK';
        }
        else {
            const [lang, region] = normalizedLanguage.split('-');
            iso6391 = lang;
            iso31661 = region || 'US';
        }
        const translation = collection.translations.find((t) => t.iso6391 === iso6391 && t.iso31661 === iso31661);
        const name = translation?.name || collection.name;
        const overview = translation?.overview || collection.overview;
        const posterPath = translation?.posterPath || collection.posterPath;
        const backdropPath = translation?.backdropPath || collection.backdropPath;
        return {
            id: collection.id,
            name: name,
            original_language: collection.originalLanguage,
            original_name: collection.originalName,
            overview: overview,
            poster_path: posterPath,
            backdrop_path: backdropPath,
            parts: collection.parts.map((part) => {
                const video = part.video;
                let videoTranslation = null;
                if ((0, language_utils_1.isUkrainianLanguageCode)(normalizedLanguage)) {
                    videoTranslation = video.translations.find((t) => t.translation?.iso6391 === 'uk' && t.translation?.iso31661 === 'UK')?.translation;
                    if (!videoTranslation) {
                        videoTranslation = video.translations.find((t) => t.translation?.iso6391 === 'uk' && t.translation?.iso31661 === 'UA')?.translation;
                    }
                    if (!videoTranslation) {
                        videoTranslation = video.translations.find((t) => t.translation?.iso6391 === 'uk')?.translation;
                    }
                }
                else {
                    videoTranslation = video.translations.find((t) => t.translation?.iso6391 === iso6391 &&
                        t.translation?.iso31661 === iso31661)?.translation;
                }
                return {
                    adult: video.adult,
                    backdrop_path: video.backdropPath,
                    id: video.id,
                    title: videoTranslation?.title || video.originalTitle,
                    original_title: video.originalTitle,
                    overview: videoTranslation?.overview || video.overview,
                    poster_path: video.posterPath,
                    media_type: video.mediaType,
                    original_language: video.originalLanguage,
                    genre_ids: video.genres.map((g) => g.genreId),
                    popularity: video.popularity,
                    release_date: video.releaseDate,
                    video: video.video,
                    vote_average: video.voteAverage,
                    vote_count: video.voteCount,
                };
            }),
        };
    }
    async getCollectionImages(collectionId) {
        const collection = await this.prisma.collection.findUnique({
            where: { id: collectionId },
            select: {
                id: true,
                backdropPath: true,
                posterPath: true,
            },
        });
        if (!collection) {
            return null;
        }
        const backdrops = collection.backdropPath ? [{
                aspect_ratio: 1.78,
                height: 1080,
                iso_639_1: null,
                file_path: collection.backdropPath,
                vote_average: 5.5,
                vote_count: 10,
                width: 1920,
            }] : [];
        const posters = collection.posterPath ? [{
                aspect_ratio: 0.67,
                height: 2048,
                iso_639_1: null,
                file_path: collection.posterPath,
                vote_average: 5.5,
                vote_count: 10,
                width: 1365,
            }] : [];
        return {
            id: collection.id,
            backdrops,
            posters,
        };
    }
    async getCollectionTranslations(collectionId) {
        const collection = await this.prisma.collection.findUnique({
            where: { id: collectionId },
            include: {
                translations: true,
            },
        });
        if (!collection) {
            return null;
        }
        return {
            id: collection.id,
            translations: collection.translations.map(translation => ({
                iso_3166_1: translation.iso31661,
                iso_639_1: translation.iso6391,
                name: translation.name,
                english_name: translation.englishName,
                data: {
                    title: translation.name,
                    overview: translation.overview,
                    homepage: null,
                    poster_path: translation.posterPath,
                    backdrop_path: translation.backdropPath,
                },
            })),
        };
    }
};
exports.LocalTmdbCollectionService = LocalTmdbCollectionService;
exports.LocalTmdbCollectionService = LocalTmdbCollectionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbCollectionService);
//# sourceMappingURL=local-tmdb-collection.service.js.map