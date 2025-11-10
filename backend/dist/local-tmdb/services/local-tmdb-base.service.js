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
exports.LocalTmdbBaseService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const language_utils_1 = require("../../common/utils/language.utils");
let LocalTmdbBaseService = class LocalTmdbBaseService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    parseLanguageWithUkrainianFallback(language) {
        if (!language)
            return { iso6391: '' };
        const normalizedLanguage = (0, language_utils_1.normalizeLanguageCode)(language);
        if ((0, language_utils_1.isUkrainianLanguageCode)(normalizedLanguage)) {
            return { iso6391: 'uk', iso31661: 'UK' };
        }
        const [lang, region] = normalizedLanguage.split('-');
        return { iso6391: lang, iso31661: region };
    }
    findTranslationWithUkrainianFallback(translations, language) {
        if (!language || !translations || translations.length === 0)
            return null;
        const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language);
        if (!iso6391)
            return null;
        if (iso6391 === 'uk') {
            let translation = translations.find((t) => {
                const translationData = t.translation || t;
                return translationData.iso6391 === 'uk' && translationData.iso31661 === 'UK';
            });
            if (!translation) {
                translation = translations.find((t) => {
                    const translationData = t.translation || t;
                    return translationData.iso6391 === 'uk' && translationData.iso31661 === 'UA';
                });
            }
            if (!translation) {
                translation = translations.find((t) => {
                    const translationData = t.translation || t;
                    return translationData.iso6391 === 'uk';
                });
            }
            return translation;
        }
        return translations.find((t) => {
            const translationData = t.translation || t;
            return translationData.iso6391 === iso6391 && (!iso31661 || translationData.iso31661 === iso31661);
        });
    }
    formatVideoForResponse(video, language) {
        if (!video)
            return null;
        let iso6391;
        let iso31661;
        let genreIso6391;
        let genreIso31661;
        if (language) {
            const normalizedLanguage = (0, language_utils_1.normalizeLanguageCode)(language);
            const [lang, region] = normalizedLanguage.split('-');
            iso6391 = lang;
            iso31661 = region;
            genreIso6391 = lang;
            genreIso31661 = region;
            if ((0, language_utils_1.isUkrainianLanguageCode)(normalizedLanguage)) {
                iso6391 = 'uk';
                iso31661 = 'UK';
                genreIso31661 = 'UK';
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
            return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
        });
        const localizedPosterPath = translation?.posterPath || video.posterPath;
        const localizedBackdropPath = translation?.backdropPath || video.backdropPath;
        return {
            adult: video.adult,
            backdrop_path: localizedBackdropPath || null,
            belongs_to_collection: video.collection ? {
                id: video.collection.id,
                name: collectionTranslation?.name || video.collection.name,
                poster_path: collectionTranslation?.posterPath || video.collection.posterPath,
                backdrop_path: collectionTranslation?.backdropPath || video.collection.backdropPath,
            } : null,
            budget: video.budget,
            genres: video.genres?.map((vg) => {
                let genreTranslation = null;
                if ((0, language_utils_1.isUkrainianLanguageCode)((0, language_utils_1.normalizeLanguageCode)(language || ''))) {
                    genreTranslation = vg.genre.translations?.find((t) => t.iso6391 === 'uk' && t.iso31661 === 'UK');
                    if (!genreTranslation) {
                        genreTranslation = vg.genre.translations?.find((t) => t.iso6391 === 'uk' && t.iso31661 === 'UA');
                    }
                }
                else {
                    genreTranslation = vg.genre.translations?.find((t) => {
                        if (!genreIso6391)
                            return false;
                        return t.iso6391 === genreIso6391 && (!genreIso31661 || t.iso31661 === genreIso31661);
                    });
                    if (!genreTranslation && genreIso6391 === 'en') {
                        genreTranslation = vg.genre.translations?.find((t) => t.iso6391 === 'en' && t.iso31661 === 'US');
                    }
                }
                return {
                    id: vg.genre.id,
                    name: genreTranslation?.name || vg.genre?.name || 'Unknown',
                };
            }) || [],
            homepage: translation?.homepage || null,
            id: video.id,
            imdb_id: video.imdbId,
            original_language: video.originalLanguage,
            original_title: video.originalTitle,
            overview: translation?.overview || video.overview,
            popularity: video.popularity,
            poster_path: localizedPosterPath || null,
            production_companies: video.companies?.map((vc) => ({
                id: vc.company.id,
                logo_path: vc.company.logoPath,
                name: vc.company.name,
                origin_country: vc.company.originCountry,
            })) || [],
            production_countries: video.countries?.map((vc) => ({
                iso_3166_1: vc.country.iso3166,
                name: vc.country.name,
            })) || [],
            release_date: video.releaseDate,
            revenue: video.revenue,
            runtime: video.runtime,
            spoken_languages: video.languages?.map((vl) => ({
                english_name: vl.language.englishName,
                iso_639_1: vl.language.iso639,
                name: vl.language.name,
            })) || [],
            status: video.status,
            tagline: translation?.tagline || null,
            title: translation?.title || video.originalTitle,
            video: video.video,
            vote_average: video.voteAverage,
            vote_count: video.voteCount,
        };
    }
    formatPersonForResponse(person, language) {
        if (!person)
            return null;
        let iso6391;
        let iso31661;
        if (language) {
            const normalizedLanguage = (0, language_utils_1.normalizeLanguageCode)(language);
            const [lang, region] = normalizedLanguage.split('-');
            iso6391 = lang;
            iso31661 = region;
        }
        const translation = person.person.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
        });
        return {
            adult: false,
            gender: 0,
            id: person.id,
            known_for_department: null,
            name: translation?.name || person.person.name,
            original_name: person.person.translations?.find((t) => t.iso6391 === 'en')?.englishName || person.person.name,
            popularity: person.person.popularity || 0,
            profile_path: person.person.profilePath,
            cast_id: person.castId,
            character: person.character,
            credit_id: person.creditId,
            order: person.order,
        };
    }
    formatCrewForResponse(crew, language) {
        if (!crew)
            return null;
        let iso6391;
        let iso31661;
        if (language) {
            const normalizedLanguage = (0, language_utils_1.normalizeLanguageCode)(language);
            const [lang, region] = normalizedLanguage.split('-');
            iso6391 = lang;
            iso31661 = region;
        }
        const translation = crew.person.translations?.find((t) => {
            if (!iso6391)
                return false;
            return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
        });
        return {
            adult: false,
            gender: 0,
            id: crew.id,
            known_for_department: null,
            name: translation?.name || crew.person.name,
            original_name: crew.person.translations?.find((t) => t.iso6391 === 'en')?.englishName || crew.person.name,
            popularity: crew.person.popularity || 0,
            profile_path: crew.person.profilePath,
            credit_id: crew.creditId,
            department: crew.department,
            job: crew.job,
        };
    }
    formatImageForResponse(image, imageType) {
        if (!image)
            return null;
        return {
            aspect_ratio: image.image.aspectRatio,
            file_path: image.image.filePath,
            height: image.image.height,
            iso_639_1: image.image.language,
            vote_average: image.image.voteAverage,
            vote_count: image.image.voteCount,
            width: image.image.width,
        };
    }
    formatVideoForMediaResponse(video, language) {
        if (!video)
            return null;
        return {
            id: video.id,
            iso_639_1: video.iso6391,
            iso_3166_1: video.iso31661,
            key: video.key,
            name: video.name,
            official: video.official,
            published_at: video.publishedAt,
            site: video.site,
            size: video.size,
            type: video.type,
        };
    }
    formatReviewForResponse(review) {
        if (!review)
            return null;
        return {
            id: review.id,
            author: review.review.author,
            author_details: review.review.authorDetails,
            content: review.review.content,
            created_at: review.review.createdAt,
            iso_639_1: review.review.iso6391,
            media_id: review.videoId,
            media_title: review.video?.originalTitle,
            media_type: review.video?.mediaType,
            updated_at: review.review.updatedAt,
            url: review.review.url,
        };
    }
};
exports.LocalTmdbBaseService = LocalTmdbBaseService;
exports.LocalTmdbBaseService = LocalTmdbBaseService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbBaseService);
//# sourceMappingURL=local-tmdb-base.service.js.map