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
exports.LocalTmdbDetailsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const local_tmdb_base_service_1 = require("./local-tmdb-base.service");
let LocalTmdbDetailsService = class LocalTmdbDetailsService extends local_tmdb_base_service_1.LocalTmdbBaseService {
    constructor(prisma) {
        super(prisma);
    }
    async getMovieDetails(movieId, language, appendToResponse) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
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
                cast: {
                    include: {
                        person: {
                            include: {
                                translations: true,
                            },
                        },
                    },
                },
                crew: {
                    include: {
                        person: {
                            include: {
                                translations: true,
                            },
                        },
                    },
                },
                images: {
                    include: {
                        image: true,
                    },
                },
                videos: true,
                keywords: {
                    include: {
                        keyword: true,
                    },
                },
                reviews: {
                    include: {
                        review: true,
                    },
                },
                alternativeTitles: true,
                releaseDates: true,
                watchProviders: {
                    include: {
                        provider: true,
                    },
                },
                translations: {
                    include: {
                        translation: true,
                    },
                },
            },
        });
        if (!video) {
            return null;
        }
        const baseResponse = this.formatVideoForResponse(video, language);
        if (appendToResponse) {
            const appendOptions = appendToResponse.split(',');
            const additionalData = {};
            if (appendOptions.includes('credits')) {
                additionalData.credits = {
                    cast: video.cast?.sort((a, b) => (a.order || 999) - (b.order || 999)).map((cast) => this.formatPersonForResponse(cast, language)) || [],
                    crew: video.crew?.map((crew) => this.formatCrewForResponse(crew, language)) || [],
                };
            }
            if (appendOptions.includes('images')) {
                additionalData.images = {
                    backdrops: video.images?.filter((img) => img.imageType === 'backdrop').sort((a, b) => (b.image?.voteAverage || 0) - (a.image?.voteAverage || 0)).map((img) => this.formatImageForResponse(img, 'backdrop')) || [],
                    logos: video.images?.filter((img) => img.imageType === 'logo').sort((a, b) => (b.image?.voteAverage || 0) - (a.image?.voteAverage || 0)).map((img) => this.formatImageForResponse(img, 'logo')) || [],
                    posters: video.images?.filter((img) => img.imageType === 'poster').sort((a, b) => (b.image?.voteAverage || 0) - (a.image?.voteAverage || 0)).map((img) => this.formatImageForResponse(img, 'poster')) || [],
                };
            }
            if (appendOptions.includes('videos')) {
                let filteredVideos = video.videos;
                if (language) {
                    const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language);
                    filteredVideos = video.videos?.filter((v) => {
                        if (iso6391 === 'uk') {
                            return v.iso6391 === 'uk' && (v.iso31661 === 'UK' || v.iso31661 === 'UA');
                        }
                        return v.iso6391 === iso6391 && v.iso31661 === iso31661;
                    }) || [];
                }
                additionalData.videos = {
                    results: filteredVideos.map((video) => this.formatVideoForMediaResponse(video, language)) || [],
                };
            }
            if (appendOptions.includes('keywords')) {
                additionalData.keywords = {
                    results: video.keywords?.map((keyword) => ({
                        id: keyword.keyword.id,
                        name: keyword.keyword.name,
                    })) || [],
                };
            }
            if (appendOptions.includes('reviews')) {
                additionalData.reviews = {
                    page: 1,
                    results: video.reviews?.slice(0, 20).map((review) => this.formatReviewForResponse(review)) || [],
                    total_pages: Math.ceil(video.reviews?.length / 20) || 0,
                    total_results: video.reviews?.length || 0,
                };
            }
            if (appendOptions.includes('alternative_titles')) {
                additionalData.alternative_titles = {
                    results: video.alternativeTitles?.map((title) => ({
                        iso_3166_1: title.iso3166,
                        title: title.title,
                        type: title.type,
                    })) || [],
                };
            }
            if (appendOptions.includes('release_dates')) {
                additionalData.release_dates = {
                    results: video.releaseDates?.map((release) => ({
                        iso_3166_1: release.country,
                        release_dates: [{
                                certification: '',
                                iso_639_1: language || 'en',
                                note: release.note,
                                release_date: release.releaseDate,
                                type: release.type,
                            }],
                    })) || [],
                };
            }
            if (appendOptions.includes('watch/providers')) {
                additionalData['watch/providers'] = {
                    results: this.groupWatchProvidersByCountry(video.watchProviders),
                };
            }
            return { ...baseResponse, ...additionalData };
        }
        return baseResponse;
    }
    async getTvDetails(tvId, language, appendToResponse) {
        return this.getMovieDetails(tvId, language, appendToResponse);
    }
    groupWatchProvidersByCountry(watchProviders) {
        const grouped = {};
        watchProviders?.forEach((wp) => {
            if (!grouped[wp.country]) {
                grouped[wp.country] = {
                    link: '',
                    buy: [],
                    flatrate: [],
                    rent: [],
                };
            }
            const providerData = {
                logo_path: wp.provider.logoPath,
                provider_id: wp.provider.providerId,
                provider_name: wp.provider.name,
                display_priority: 0,
            };
            switch (wp.providerType) {
                case 'buy':
                    grouped[wp.country].buy.push(providerData);
                    break;
                case 'flatrate':
                    grouped[wp.country].flatrate.push(providerData);
                    break;
                case 'rent':
                    grouped[wp.country].rent.push(providerData);
                    break;
            }
        });
        return grouped;
    }
};
exports.LocalTmdbDetailsService = LocalTmdbDetailsService;
exports.LocalTmdbDetailsService = LocalTmdbDetailsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbDetailsService);
//# sourceMappingURL=local-tmdb-details.service.js.map