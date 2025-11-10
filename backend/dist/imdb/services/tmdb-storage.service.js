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
var TMDBStorageService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBStorageService = void 0;
const common_1 = require("@nestjs/common");
const language_utils_1 = require("../../common/utils/language.utils");
const prisma_service_1 = require("../../db/prisma.service");
const tmdb_client_1 = require("../tmdb-client");
const tmdb_lists_service_1 = require("./tmdb-lists.service");
let TMDBStorageService = TMDBStorageService_1 = class TMDBStorageService {
    prisma;
    tmdbListsService;
    logger = new common_1.Logger(TMDBStorageService_1.name);
    constructor(prisma, tmdbListsService) {
        this.prisma = prisma;
        this.tmdbListsService = tmdbListsService;
    }
    async storeCompleteData(tmdbId, mediaType, data) {
        try {
            const languages = ['ru-RU', 'uk-UK', 'en-US'];
            for (const language of languages) {
                await this.prisma.$transaction(async (tx) => {
                    await this.storeIndividualComponents(tx, tmdbId, mediaType, data, language);
                }, {
                    maxWait: 60000,
                    timeout: 60000,
                });
            }
            this.logger.log(`Successfully stored TMDB data for ${mediaType} ID: ${tmdbId} in ${languages.length} languages`);
        }
        catch (error) {
            this.logger.error(`Failed to store TMDB data for ${mediaType} ID: ${tmdbId}`, error);
            throw error;
        }
    }
    async getVideoId(tx, tmdbId) {
        const video = await tx.video.findFirst({
            where: { tmdbId },
        });
        return video?.id || null;
    }
    async updateVideoDetails(tx, tmdbId, mediaType, data, language) {
        const details = data.details[language];
        if (!details) {
            this.logger.warn(`No details found for language ${language} and TMDB ID ${tmdbId}`);
            return;
        }
        const existingVideo = await tx.video.findFirst({
            where: { tmdbId },
        });
        if (!existingVideo) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping details update`);
            return;
        }
        await tx.video.update({
            where: { tmdbId },
            data: {
                originalTitle: 'original_title' in details
                    ? details.original_title
                    : 'original_name' in details
                        ? details.original_name
                        : undefined,
                releaseDate: 'release_date' in details
                    ? details.release_date
                    : 'first_air_date' in details
                        ? details.first_air_date
                        : undefined,
                voteAverage: details.vote_average,
                voteCount: details.vote_count,
                popularity: details.popularity,
                status: details.status,
                imdbId: data.external_ids?.imdb_id,
                mediaType,
            },
        });
    }
    async storeIndividualComponents(tx, tmdbId, mediaType, data, language) {
        await this.updateVideoDetails(tx, tmdbId, mediaType, data, language);
        const details = data.details[language];
        if (details && 'genres' in details && details.genres) {
            await this.storeGenres(tx, tmdbId, mediaType, details, language);
        }
        if (details &&
            'production_companies' in details &&
            details.production_companies) {
            await this.storeProductionCompanies(tx, tmdbId, mediaType, details, language);
        }
        if (details &&
            'production_countries' in details &&
            details.production_countries) {
            await this.storeProductionCountries(tx, tmdbId, mediaType, details, language);
        }
        if (details && 'spoken_languages' in details && details.spoken_languages) {
            await this.storeLanguages(tx, tmdbId, mediaType, details, language);
        }
        if (data.credits && data.credits[language]) {
            await this.storeCredits(tx, tmdbId, mediaType, data.credits[language], language);
        }
        if (data.images?.posters?.length > 0) {
            await this.storeImages(tmdbId, data.images, tx);
        }
        if (data.keywords &&
            (data.keywords.keywords ||
                data.keywords.results)) {
            await this.storeKeywords(tx, tmdbId, mediaType, data.keywords, language);
        }
        if (data.videos?.results && data.videos.results.length > 0) {
            await this.storeVideos(tx, tmdbId, mediaType, data.videos, language);
        }
        if (data.translations?.translations &&
            data.translations.translations.length > 0) {
            await this.storeTranslations(tx, tmdbId, mediaType, data.translations, language, data.details);
        }
        if (data.alternative_titles &&
            (data.alternative_titles.titles ||
                data.alternative_titles.results)) {
            await this.storeAlternativeTitles(tx, tmdbId, mediaType, data.alternative_titles, language);
        }
        if (data.reviews?.results && data.reviews.results.length > 0) {
            await this.storeReviews(tx, tmdbId, mediaType, data.reviews, language);
        }
        if (data.watch_providers?.results) {
            await this.storeWatchProviders(tx, tmdbId, mediaType, data.watch_providers, language);
        }
        try {
            if (mediaType === 'movie') {
                await this.tmdbListsService.storeMovieLists(tmdbId, mediaType, language);
            }
            else if (mediaType === 'tv') {
                await this.tmdbListsService.storeTvLists(tmdbId, mediaType, language);
            }
        }
        catch (error) {
            this.logger.warn(`Failed to store lists for ${mediaType} ID ${tmdbId}: ${error.message}`);
        }
    }
    async storeCredits(tx, tmdbId, mediaType, creditsData, language) {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping credits`);
            return;
        }
        const tmdbClient = (0, tmdb_client_1.getTmdbClient)();
        if (creditsData.cast?.length > 0) {
            this.logger.log(`Processing ${creditsData.cast.length} cast members for video ${videoId}`);
            const batchSize = 10;
            for (let i = 0; i < creditsData.cast.length; i += batchSize) {
                const batch = creditsData.cast.slice(i, i + batchSize);
                this.logger.log(`Processing batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(creditsData.cast.length / batchSize)}`);
                for (const person of batch) {
                    try {
                        const personRecord = await tx.person.upsert({
                            where: {
                                tmdbId: person.id,
                            },
                            update: {
                                profilePath: person.profile_path,
                                popularity: person.popularity,
                            },
                            create: {
                                tmdbId: person.id,
                                profilePath: person.profile_path,
                                popularity: person.popularity,
                            },
                        });
                        const [iso6391, iso31661] = language.split('-');
                        const normalizedIso6391 = (0, language_utils_1.normalizeIso6391)(iso6391);
                        const normalizedIso31661 = (0, language_utils_1.normalizeIso31661)(iso31661);
                        await tx.personTranslation.upsert({
                            where: {
                                personId_iso6391_iso31661: {
                                    personId: personRecord.id,
                                    iso6391: normalizedIso6391,
                                    iso31661: normalizedIso31661,
                                },
                            },
                            update: {
                                name: person.name,
                                englishName: person.original_name,
                            },
                            create: {
                                personId: personRecord.id,
                                iso6391: normalizedIso6391,
                                iso31661: normalizedIso31661,
                                name: person.name,
                                englishName: person.original_name,
                            },
                        });
                        await tx.videoCast.upsert({
                            where: {
                                videoId_personId_character: {
                                    videoId: videoId,
                                    personId: personRecord.id,
                                    character: person.character || '',
                                },
                            },
                            update: {
                                character: person.character,
                                order: person.order,
                                castId: person.cast_id,
                            },
                            create: {
                                videoId: videoId,
                                personId: personRecord.id,
                                character: person.character,
                                order: person.order,
                                castId: person.cast_id,
                            },
                        });
                    }
                    catch (error) {
                        this.logger.error(`Failed to store cast member ${person.id}: ${error.message}`);
                    }
                }
                if (i + batchSize < creditsData.cast.length) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
            }
        }
        if (creditsData.crew?.length > 0) {
            this.logger.log(`Processing ${creditsData.crew.length} crew members for video ${videoId}`);
            const batchSize = 10;
            for (let i = 0; i < creditsData.crew.length; i += batchSize) {
                const batch = creditsData.crew.slice(i, i + batchSize);
                this.logger.log(`Processing crew batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(creditsData.crew.length / batchSize)}`);
                for (const person of batch) {
                    try {
                        const personRecord = await tx.person.upsert({
                            where: {
                                tmdbId: person.id,
                            },
                            update: {
                                profilePath: person.profile_path,
                                popularity: person.popularity,
                            },
                            create: {
                                tmdbId: person.id,
                                profilePath: person.profile_path,
                                popularity: person.popularity,
                            },
                        });
                        const [iso6391, iso31661] = language.split('-');
                        const normalizedIso6391 = (0, language_utils_1.normalizeIso6391)(iso6391);
                        const normalizedIso31661 = (0, language_utils_1.normalizeIso31661)(iso31661);
                        await tx.personTranslation.upsert({
                            where: {
                                personId_iso6391_iso31661: {
                                    personId: personRecord.id,
                                    iso6391: normalizedIso6391,
                                    iso31661: normalizedIso31661,
                                },
                            },
                            update: {
                                name: person.name,
                                englishName: person.original_name,
                            },
                            create: {
                                personId: personRecord.id,
                                iso6391: normalizedIso6391,
                                iso31661: normalizedIso31661,
                                name: person.name,
                                englishName: person.original_name,
                            },
                        });
                        await tx.videoCrew.upsert({
                            where: {
                                videoId_personId_department_job: {
                                    videoId: videoId,
                                    personId: personRecord.id,
                                    department: person.department || '',
                                    job: person.job || '',
                                },
                            },
                            update: {
                                job: person.job,
                                department: person.department,
                                creditId: person.credit_id,
                            },
                            create: {
                                videoId: videoId,
                                personId: personRecord.id,
                                job: person.job,
                                department: person.department,
                                creditId: person.credit_id,
                            },
                        });
                    }
                    catch (error) {
                        this.logger.error(`Failed to store crew member ${person.id}: ${error.message}`);
                    }
                }
                if (i + batchSize < creditsData.crew.length) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
            }
        }
    }
    async storeImages(tmdbId, imagesData, tx) {
        if (!imagesData)
            return;
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            console.warn(`Video not found for tmdbId: ${tmdbId} in storeImages`);
            return;
        }
        if (imagesData.backdrops?.length > 0) {
            for (const image of imagesData.backdrops) {
                const imageRecord = await tx.image.upsert({
                    where: { filePath: image.file_path },
                    update: {
                        aspectRatio: image.aspect_ratio,
                        height: image.height,
                        width: image.width,
                        voteAverage: image.vote_average,
                        voteCount: image.vote_count,
                        language: image.iso_639_1,
                    },
                    create: {
                        filePath: image.file_path,
                        aspectRatio: image.aspect_ratio,
                        height: image.height,
                        width: image.width,
                        voteAverage: image.vote_average,
                        voteCount: image.vote_count,
                        language: image.iso_639_1,
                    },
                });
                await tx.videoImage.upsert({
                    where: {
                        videoId_imageId_imageType: {
                            videoId: videoId,
                            imageId: imageRecord.id,
                            imageType: 'backdrop',
                        },
                    },
                    update: {},
                    create: {
                        videoId: videoId,
                        imageId: imageRecord.id,
                        imageType: 'backdrop',
                    },
                });
            }
        }
        if (imagesData.posters?.length > 0) {
            for (const image of imagesData.posters) {
                const imageRecord = await tx.image.upsert({
                    where: { filePath: image.file_path },
                    update: {
                        aspectRatio: image.aspect_ratio,
                        height: image.height,
                        width: image.width,
                        voteAverage: image.vote_average,
                        voteCount: image.vote_count,
                        language: image.iso_639_1,
                    },
                    create: {
                        filePath: image.file_path,
                        aspectRatio: image.aspect_ratio,
                        height: image.height,
                        width: image.width,
                        voteAverage: image.vote_average,
                        voteCount: image.vote_count,
                        language: image.iso_639_1,
                    },
                });
                await tx.videoImage.upsert({
                    where: {
                        videoId_imageId_imageType: {
                            videoId: videoId,
                            imageId: imageRecord.id,
                            imageType: 'poster',
                        },
                    },
                    update: {},
                    create: {
                        videoId: videoId,
                        imageId: imageRecord.id,
                        imageType: 'poster',
                    },
                });
            }
        }
    }
    async storeKeywords(tx, tmdbId, mediaType, keywordsData, language = 'en') {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            console.warn(`Video not found for tmdbId: ${tmdbId} in storeKeywords`);
            return;
        }
        const keywords = mediaType === 'movie'
            ? keywordsData.keywords
            : keywordsData.results;
        if (keywords && keywords.length > 0) {
            for (const keyword of keywords) {
                const keywordRecord = await tx.keyword.upsert({
                    where: {
                        name: keyword.name,
                    },
                    update: {
                        tmdbId: keyword.id,
                    },
                    create: {
                        name: keyword.name,
                        tmdbId: keyword.id,
                    },
                });
                await tx.videoKeyword.upsert({
                    where: {
                        videoId_keywordId: {
                            videoId: videoId,
                            keywordId: keywordRecord.id,
                        },
                    },
                    update: {},
                    create: {
                        videoId: videoId,
                        keywordId: keywordRecord.id,
                    },
                });
            }
        }
    }
    async storeVideos(tx, tmdbId, mediaType, videosData, language = 'en') {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping videos`);
            return;
        }
        if (videosData.results && videosData.results.length > 0) {
            this.logger.log(`Storing ${videosData.results.length} videos for TMDB ID ${tmdbId} (language: ${language})`);
            for (const video of videosData.results) {
                await tx.videoVideo.upsert({
                    where: {
                        videoId_key: {
                            videoId: videoId,
                            key: video.key,
                        },
                    },
                    update: {
                        name: video.name,
                        site: video.site,
                        size: video.size,
                        type: video.type,
                        official: video.official,
                        publishedAt: video.published_at,
                        iso6391: video.iso_639_1,
                        iso31661: video.iso_3166_1,
                    },
                    create: {
                        videoId: videoId,
                        name: video.name,
                        key: video.key,
                        site: video.site,
                        size: video.size,
                        type: video.type,
                        official: video.official,
                        publishedAt: video.published_at,
                        iso6391: video.iso_639_1,
                        iso31661: video.iso_3166_1,
                    },
                });
            }
            this.logger.log(`Successfully stored ${videosData.results.length} videos for TMDB ID ${tmdbId}`);
        }
        else {
            this.logger.debug(`No videos found for TMDB ID ${tmdbId} in language ${language}`);
        }
    }
    async storeTranslations(tx, tmdbId, mediaType, translationsData, language = 'en', details) {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping translations`);
            return;
        }
        if (translationsData.translations && translationsData.translations.length > 0) {
            for (const translation of translationsData.translations) {
                const translationData = translation.data || {};
                const normalizedIso6391 = (0, language_utils_1.normalizeIso6391)(translation.iso_639_1 || 'en');
                const normalizedIso31661 = (0, language_utils_1.normalizeIso31661)(translation.iso_3166_1 || 'US');
                const langKey = `${normalizedIso6391}-${normalizedIso31661}`;
                const localizedDetails = details?.[langKey] || details?.[normalizedIso6391];
                const localizedPosterPath = localizedDetails?.poster_path;
                const localizedBackdropPath = localizedDetails?.backdrop_path;
                const existingTranslationForVideo = await tx.translation.findFirst({
                    where: {
                        iso6391: normalizedIso6391,
                        iso31661: normalizedIso31661,
                        videos: { some: { videoId } },
                    },
                });
                let translationRecord;
                if (existingTranslationForVideo) {
                    translationRecord = await tx.translation.update({
                        where: { id: existingTranslationForVideo.id },
                        data: {
                            name: translation.name,
                            englishName: translation.english_name,
                            title: translationData.name || translationData.title,
                            overview: translationData.overview,
                            homepage: translationData.homepage,
                            tagline: translationData.tagline,
                            runtime: translationData.runtime || null,
                            posterPath: localizedPosterPath || translationData.poster_path,
                            backdropPath: localizedBackdropPath || translationData.backdrop_path,
                        },
                    });
                }
                else {
                    translationRecord = await tx.translation.create({
                        data: {
                            iso6391: normalizedIso6391,
                            iso31661: normalizedIso31661,
                            name: translation.name,
                            englishName: translation.english_name,
                            title: translationData.name || translationData.title,
                            overview: translationData.overview,
                            homepage: translationData.homepage,
                            tagline: translationData.tagline,
                            runtime: translationData.runtime || null,
                            posterPath: localizedPosterPath || translationData.poster_path,
                            backdropPath: localizedBackdropPath || translationData.backdrop_path,
                        },
                    });
                }
                await tx.videoTranslation.upsert({
                    where: {
                        videoId_translationId: {
                            videoId,
                            translationId: translationRecord.id,
                        },
                    },
                    update: {},
                    create: {
                        videoId,
                        translationId: translationRecord.id,
                    },
                });
            }
        }
    }
    async storeAlternativeTitles(tx, tmdbId, mediaType, alternativeTitlesData, language = 'en') {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping alternative titles`);
            return;
        }
        const titles = mediaType === 'movie'
            ? alternativeTitlesData.titles
            : alternativeTitlesData.results;
        if (titles && titles.length > 0) {
            for (const title of titles) {
                await tx.videoAlternativeTitle.upsert({
                    where: {
                        videoId_title_language: {
                            videoId: videoId,
                            title: title.title,
                            language: title.iso_3166_1 || null,
                        },
                    },
                    update: {
                        type: title.type,
                        iso3166: title.iso_3166_1 || null,
                    },
                    create: {
                        videoId: videoId,
                        title: title.title,
                        language: title.iso_3166_1 || null,
                        type: title.type,
                        iso3166: title.iso_3166_1 || null,
                    },
                });
            }
        }
    }
    async storeReviews(tx, tmdbId, mediaType, reviewsData, language = 'en') {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping reviews`);
            return;
        }
        if (reviewsData.results && reviewsData.results.length > 0) {
            for (const review of reviewsData.results) {
                let reviewRecord = await tx.review.findFirst({
                    where: {
                        author: review.author,
                        content: review.content,
                    },
                });
                if (reviewRecord) {
                    reviewRecord = await tx.review.update({
                        where: { id: reviewRecord.id },
                        data: {
                            author: review.author,
                            content: review.content,
                            url: review.url,
                            language: language,
                            iso6391: language.split('-')[0],
                            iso31661: language.split('-')[1] || null,
                        },
                    });
                }
                else {
                    reviewRecord = await tx.review.create({
                        data: {
                            author: review.author,
                            content: review.content,
                            url: review.url,
                            language: language,
                            iso6391: language.split('-')[0],
                            iso31661: language.split('-')[1] || null,
                        },
                    });
                }
                await tx.videoReview.upsert({
                    where: {
                        videoId_reviewId: {
                            videoId: videoId,
                            reviewId: reviewRecord.id,
                        },
                    },
                    update: {},
                    create: {
                        videoId: videoId,
                        reviewId: reviewRecord.id,
                    },
                });
            }
        }
    }
    async storeWatchProviders(tx, tmdbId, mediaType, watchProvidersData, region) {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping watch providers`);
            return;
        }
        if (watchProvidersData.results) {
            const regionData = watchProvidersData.results[region];
            if (regionData) {
                for (const providerType of ['flatrate', 'rent', 'buy']) {
                    const providers = regionData[providerType];
                    if (providers?.length > 0) {
                        for (const provider of providers) {
                            const providerRecord = await tx.watchProvider.upsert({
                                where: {
                                    name: provider.provider_name,
                                },
                                update: {
                                    logoPath: provider.logo_path,
                                    providerId: provider.provider_id,
                                },
                                create: {
                                    name: provider.provider_name,
                                    logoPath: provider.logo_path,
                                    providerId: provider.provider_id,
                                },
                            });
                            await tx.videoWatchProvider.upsert({
                                where: {
                                    videoId_providerId_providerType_country: {
                                        videoId: videoId,
                                        providerId: providerRecord.id,
                                        providerType,
                                        country: region,
                                    },
                                },
                                update: {},
                                create: {
                                    videoId: videoId,
                                    providerId: providerRecord.id,
                                    providerType,
                                    country: region,
                                },
                            });
                        }
                    }
                }
            }
        }
    }
    async storeGenres(tx, tmdbId, mediaType, details, language) {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping genres`);
            return;
        }
        if (!details?.genres || !Array.isArray(details.genres)) {
            this.logger.debug(`No genres found in details for TMDB ID ${tmdbId}, language ${language}`);
            return;
        }
        const [iso6391, iso31661] = language.split('-');
        for (const genre of details.genres) {
            if (!genre.id || !genre.name) {
                continue;
            }
            const genreRecord = await tx.genre.upsert({
                where: {
                    tmdbId: genre.id,
                },
                update: {},
                create: {
                    tmdbId: genre.id,
                },
            });
            await tx.genreTranslation.upsert({
                where: {
                    genreId_iso6391_iso31661: {
                        genreId: genreRecord.id,
                        iso6391,
                        iso31661,
                    },
                },
                update: {
                    name: genre.name,
                    englishName: genre.name,
                },
                create: {
                    genreId: genreRecord.id,
                    iso6391,
                    iso31661,
                    name: genre.name,
                    englishName: genre.name,
                },
            });
            await tx.videoGenre.upsert({
                where: {
                    videoId_genreId: {
                        videoId: videoId,
                        genreId: genreRecord.id,
                    },
                },
                update: {},
                create: {
                    videoId: videoId,
                    genreId: genreRecord.id,
                },
            });
        }
        this.logger.debug(`Stored ${details.genres.length} genres for TMDB ID ${tmdbId}, language ${language}`);
    }
    async storeProductionCompanies(tx, tmdbId, mediaType, details, language) {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping production companies`);
            return;
        }
        if (!details?.production_companies ||
            !Array.isArray(details.production_companies)) {
            this.logger.debug(`No production companies found in details for TMDB ID ${tmdbId}, language ${language}`);
            return;
        }
        for (const company of details.production_companies) {
            if (!company.id || !company.name) {
                continue;
            }
            const companyRecord = await tx.company.upsert({
                where: {
                    tmdbId: company.id,
                },
                update: {
                    name: company.name,
                    logoPath: company.logo_path,
                    originCountry: company.origin_country || null,
                },
                create: {
                    tmdbId: company.id,
                    name: company.name,
                    logoPath: company.logo_path,
                    originCountry: company.origin_country || null,
                },
            });
            await tx.videoCompany.upsert({
                where: {
                    videoId_companyId: {
                        videoId: videoId,
                        companyId: companyRecord.id,
                    },
                },
                update: {},
                create: {
                    videoId: videoId,
                    companyId: companyRecord.id,
                },
            });
        }
        this.logger.debug(`Stored ${details.production_companies.length} production companies for TMDB ID ${tmdbId}, language ${language}`);
    }
    async storeProductionCountries(tx, tmdbId, mediaType, details, language) {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping production countries`);
            return;
        }
        if (!details?.production_countries ||
            !Array.isArray(details.production_countries)) {
            this.logger.debug(`No production countries found in details for TMDB ID ${tmdbId}, language ${language}`);
            return;
        }
        for (const country of details.production_countries) {
            if (!country.iso_3166_1 || !country.name) {
                continue;
            }
            const countryRecord = await tx.country.upsert({
                where: {
                    iso3166: country.iso_3166_1,
                },
                update: {
                    name: country.name,
                },
                create: {
                    iso3166: country.iso_3166_1,
                    name: country.name,
                },
            });
            await tx.videoCountry.upsert({
                where: {
                    videoId_countryId: {
                        videoId: videoId,
                        countryId: countryRecord.id,
                    },
                },
                update: {},
                create: {
                    videoId: videoId,
                    countryId: countryRecord.id,
                },
            });
        }
        this.logger.debug(`Stored ${details.production_countries.length} production countries for TMDB ID ${tmdbId}, language ${language}`);
    }
    async storeLanguages(tx, tmdbId, mediaType, details, language) {
        const videoId = await this.getVideoId(tx, tmdbId);
        if (!videoId) {
            this.logger.warn(`Video not found for TMDB ID ${tmdbId}, skipping spoken languages`);
            return;
        }
        if (!details?.spoken_languages ||
            !Array.isArray(details.spoken_languages)) {
            this.logger.debug(`No spoken languages found in details for TMDB ID ${tmdbId}, language ${language}`);
            return;
        }
        for (const spokenLang of details.spoken_languages) {
            if (!spokenLang.iso_639_1) {
                continue;
            }
            const languageRecord = await tx.language.findFirst({
                where: {
                    iso639: spokenLang.iso_639_1,
                },
            });
            if (!languageRecord) {
                this.logger.debug(`Language not found in database for iso_639_1: ${spokenLang.iso_639_1}`);
                continue;
            }
            await tx.videoLanguage.upsert({
                where: {
                    videoId_languageId: {
                        videoId: videoId,
                        languageId: languageRecord.id,
                    },
                },
                update: {},
                create: {
                    videoId: videoId,
                    languageId: languageRecord.id,
                },
            });
        }
        this.logger.debug(`Stored ${details.spoken_languages.length} spoken languages for TMDB ID ${tmdbId}, language ${language}`);
    }
    async checkTranslationsExist(tmdbId, mediaType, languages) {
        try {
            for (const language of languages) {
                const [iso6391, iso31661] = language.split('-');
                const translationCount = await this.prisma.translation.count({
                    where: {
                        iso6391,
                        iso31661,
                        videos: {
                            some: {
                                video: {
                                    tmdbId,
                                },
                            },
                        },
                    },
                });
                if (translationCount === 0) {
                    return false;
                }
            }
            return true;
        }
        catch (error) {
            this.logger.error(`Failed to check translations exist for ${mediaType} ID: ${tmdbId}`, error);
            return false;
        }
    }
    async checkBasicDataExists(tmdbId, mediaType) {
        try {
            const personCount = await this.prisma.person.count({
                where: { tmdbId },
            });
            const videoCastCount = await this.prisma.videoCast.count({
                where: {
                    video: { tmdbId },
                },
            });
            const videoCrewCount = await this.prisma.videoCrew.count({
                where: {
                    video: { tmdbId },
                },
            });
            return personCount > 0 || videoCastCount > 0 || videoCrewCount > 0;
        }
        catch (error) {
            this.logger.error(`Failed to check basic data exists for ${mediaType} ID: ${tmdbId}`, error);
            return false;
        }
    }
    async getLanguageData(tmdbId, mediaType, language) {
        try {
            const [iso6391, iso31661] = language.split('-');
            const translations = await this.prisma.translation.findMany({
                where: {
                    iso6391,
                    iso31661,
                },
                include: {
                    videos: {
                        where: {
                            video: {
                                tmdbId,
                            },
                        },
                        include: {
                            video: true,
                        },
                    },
                },
            });
            const castCredits = await this.prisma.videoCast.findMany({
                where: {
                    video: {
                        tmdbId,
                    },
                },
                include: {
                    person: {
                        include: {
                            translations: {
                                where: {
                                    iso6391,
                                    iso31661,
                                },
                            },
                        },
                    },
                },
            });
            const crewCredits = await this.prisma.videoCrew.findMany({
                where: {
                    video: {
                        tmdbId,
                    },
                },
                include: {
                    person: {
                        include: {
                            translations: {
                                where: {
                                    iso6391,
                                    iso31661,
                                },
                            },
                        },
                    },
                },
            });
            const alternativeTitles = await this.prisma.videoAlternativeTitle.findMany({
                where: {
                    video: {
                        tmdbId,
                    },
                    language: iso6391,
                },
            });
            const images = await this.prisma.videoImage.findMany({
                where: {
                    video: {
                        tmdbId,
                    },
                },
                include: {
                    image: true,
                },
            });
            const videoKeywords = await this.prisma.videoKeyword.findMany({
                where: {
                    video: {
                        tmdbId,
                    },
                },
                include: {
                    keyword: true,
                },
            });
            const videoReviews = await this.prisma.videoReview.findMany({
                where: {
                    video: {
                        tmdbId,
                    },
                },
                include: {
                    review: true,
                },
            });
            const videoVideos = await this.prisma.videoVideo.findMany({
                where: {
                    video: {
                        tmdbId,
                    },
                    iso6391,
                },
            });
            const videoGenres = await this.prisma.videoGenre.findMany({
                where: {
                    video: {
                        tmdbId,
                    },
                },
                include: {
                    genre: {
                        include: {
                            translations: {
                                where: {
                                    iso6391,
                                    iso31661,
                                },
                            },
                        },
                    },
                },
            });
            return {
                details: translations[0] || {},
                credits: {
                    cast: castCredits.map((c) => ({
                        id: c.person.tmdbId,
                        name: c.person.translations[0]?.name || 'Unknown',
                        character: c.character,
                        profile_path: c.person.profilePath,
                        order: c.order,
                        cast_id: c.castId,
                    })),
                    crew: crewCredits.map((c) => ({
                        id: c.person.tmdbId,
                        name: c.person.translations[0]?.name || 'Unknown',
                        job: c.job,
                        department: c.department,
                        profile_path: c.person.profilePath,
                        credit_id: c.creditId,
                    })),
                },
                alternative_titles: {
                    titles: alternativeTitles.map((t) => ({
                        title: t.title,
                        iso_3166_1: t.iso3166,
                        type: t.type,
                    })),
                },
                images: {
                    posters: images
                        .filter((i) => i.imageType === 'poster')
                        .map((i) => ({
                        file_path: i.image.filePath,
                        aspect_ratio: i.image.aspectRatio,
                        height: i.image.height,
                        width: i.image.width,
                        vote_average: i.image.voteAverage,
                        vote_count: i.image.voteCount,
                        iso_639_1: i.image.language,
                    })),
                },
                keywords: {
                    keywords: videoKeywords.map((k) => ({
                        id: k.keyword.tmdbId,
                        name: k.keyword.name,
                    })),
                },
                genres: {
                    genres: videoGenres.map((g) => ({
                        id: g.genre.tmdbId,
                        name: g.genre.translations[0]?.name || 'Unknown',
                    })),
                },
                reviews: {
                    results: videoReviews.map((r) => ({
                        id: r.review.id,
                        author: r.review.author,
                        content: r.review.content,
                        url: r.review.url,
                        created_at: r.review.createdAt,
                        author_details: {
                            rating: null,
                            avatar_path: null,
                            username: r.review.author,
                        },
                    })),
                },
                videos: {
                    results: videoVideos.map((v) => ({
                        id: v.videoId,
                        name: v.name,
                        key: v.key,
                        site: v.site,
                        size: v.size,
                        type: v.type,
                        official: v.official,
                        published_at: v.publishedAt,
                        iso_639_1: v.iso6391,
                        iso_3166_1: v.iso31661,
                    })),
                },
                translations: {
                    translations: translations.map((t) => ({
                        iso_3166_1: t.iso31661,
                        iso_639_1: t.iso6391,
                        name: t.name,
                        english_name: t.englishName,
                        data: {
                            name: t.name,
                            title: t.title,
                            overview: t.overview,
                            homepage: t.homepage,
                            tagline: t.tagline,
                            runtime: t.runtime,
                            poster_path: t.posterPath,
                            backdrop_path: t.backdropPath,
                        },
                    })),
                },
            };
        }
        catch (error) {
            this.logger.error(`Failed to get language data for ${mediaType} ID: ${tmdbId}, language: ${language}`, error);
            throw error;
        }
    }
    async storeCollection(tx, collectionId, collectionData, language = 'en') {
        try {
            const baseDetails = collectionData.details['en-US'] ||
                collectionData.details['en'] ||
                Object.values(collectionData.details)[0];
            if (!baseDetails) {
                throw new Error(`No collection details found for collection ID: ${collectionId}`);
            }
            const collection = await tx.collection.upsert({
                where: { tmdbId: collectionId },
                update: {
                    name: baseDetails.name,
                    originalName: baseDetails.original_name,
                    overview: baseDetails.overview,
                    posterPath: baseDetails.poster_path,
                    backdropPath: baseDetails.backdrop_path,
                    originalLanguage: baseDetails.original_language,
                },
                create: {
                    tmdbId: collectionId,
                    name: baseDetails.name,
                    originalName: baseDetails.original_name,
                    overview: baseDetails.overview,
                    posterPath: baseDetails.poster_path,
                    backdropPath: baseDetails.backdrop_path,
                    originalLanguage: baseDetails.original_language,
                },
            });
            if (collectionData.translations && collectionData.translations.translations?.length > 0) {
                for (const translation of collectionData.translations.translations) {
                    const normalizedIso6391 = (0, language_utils_1.normalizeIso6391)(translation.iso_639_1);
                    const normalizedIso31661 = (0, language_utils_1.normalizeIso31661)(translation.iso_3166_1 || 'US');
                    const langCode = normalizedIso6391;
                    const langKey = `${langCode}-${normalizedIso31661}`;
                    const localizedDetails = collectionData.details[langKey] ||
                        collectionData.details[langCode] ||
                        baseDetails;
                    await tx.collectionTranslation.upsert({
                        where: {
                            collectionId_iso6391_iso31661: {
                                collectionId: collection.id,
                                iso6391: normalizedIso6391,
                                iso31661: normalizedIso31661,
                            },
                        },
                        update: {
                            name: translation.data?.name || localizedDetails.name || baseDetails.name,
                            overview: translation.data?.overview || localizedDetails.overview || baseDetails.overview,
                            posterPath: localizedDetails.poster_path || baseDetails.poster_path,
                            backdropPath: localizedDetails.backdrop_path || baseDetails.backdrop_path,
                        },
                        create: {
                            collectionId: collection.id,
                            iso6391: normalizedIso6391,
                            iso31661: normalizedIso31661,
                            name: translation.data?.name || localizedDetails.name || baseDetails.name,
                            overview: translation.data?.overview || localizedDetails.overview || baseDetails.overview,
                            posterPath: localizedDetails.poster_path || baseDetails.poster_path,
                            backdropPath: localizedDetails.backdrop_path || baseDetails.backdrop_path,
                        },
                    });
                }
            }
            if (tx.collectionImage && collectionData.images && (collectionData.images.posters?.length > 0 || collectionData.images.backdrops?.length > 0)) {
                const allImages = [...(collectionData.images.posters || []), ...(collectionData.images.backdrops || [])];
                for (const image of allImages) {
                    await tx.collectionImage.upsert({
                        where: {
                            collectionId_filePath: {
                                collectionId: collection.id,
                                filePath: image.file_path,
                            },
                        },
                        update: {
                            width: image.width,
                            height: image.height,
                            aspectRatio: image.aspect_ratio,
                            voteAverage: image.vote_average,
                            voteCount: image.vote_count,
                            language: image.iso_639_1,
                            type: image.file_path.includes('/poster') ? 'poster' : 'backdrop',
                        },
                        create: {
                            collectionId: collection.id,
                            filePath: image.file_path,
                            width: image.width,
                            height: image.height,
                            aspectRatio: image.aspect_ratio,
                            voteAverage: image.vote_average,
                            voteCount: image.vote_count,
                            language: image.iso_639_1,
                            type: image.file_path.includes('/poster') ? 'poster' : 'backdrop',
                        },
                    });
                }
            }
            if (baseDetails.parts && baseDetails.parts.length > 0) {
                for (const part of baseDetails.parts) {
                    const video = await tx.video.findFirst({
                        where: { tmdbId: part.id },
                    });
                    if (video) {
                        await tx.collectionPart.upsert({
                            where: {
                                collectionId_videoId: {
                                    collectionId: collection.id,
                                    videoId: video.id,
                                },
                            },
                            update: {
                                orderIndex: part.order ?? 0,
                            },
                            create: {
                                collectionId: collection.id,
                                videoId: video.id,
                                orderIndex: part.order ?? 0,
                            },
                        });
                    }
                }
            }
            this.logger.log(`Successfully stored collection data for collection ID: ${collectionId}`);
        }
        catch (error) {
            this.logger.error(`Failed to store collection data for collection ID: ${collectionId}`, error);
            throw error;
        }
    }
    async getStoredData(tmdbId, mediaType) {
        try {
            const result = {};
            for (const language of ['ru-RU', 'uk-UK', 'en-US']) {
                result[language] = await this.getLanguageData(tmdbId, mediaType, language);
            }
            return result;
        }
        catch (error) {
            this.logger.error(`Failed to get stored data for ${mediaType} ID: ${tmdbId}`, error);
            throw error;
        }
    }
};
exports.TMDBStorageService = TMDBStorageService;
exports.TMDBStorageService = TMDBStorageService = TMDBStorageService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        tmdb_lists_service_1.TMDBListsService])
], TMDBStorageService);
//# sourceMappingURL=tmdb-storage.service.js.map