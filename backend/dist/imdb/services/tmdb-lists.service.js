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
var TMDBListsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TMDBListsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const tmdb_client_1 = require("../tmdb-client");
const language_utils_1 = require("../../common/utils/language.utils");
let TMDBListsService = TMDBListsService_1 = class TMDBListsService {
    prisma;
    logger = new common_1.Logger(TMDBListsService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async storeMovieLists(tmdbId, mediaType, language) {
        try {
            const tmdb = (0, tmdb_client_1.getTmdbClient)();
            const video = await this.prisma.video.findFirst({
                where: { tmdbId },
            });
            if (!video) {
                this.logger.warn(`Video not found for TMDB ID ${tmdbId}`);
                return;
            }
            const movieLists = await tmdb.movieLists({ id: tmdbId, language: language || 'en-US' });
            if (!movieLists || !movieLists.results || movieLists.results.length === 0) {
                this.logger.log(`No lists found for movie TMDB ID ${tmdbId}`);
                return;
            }
            this.logger.log(`Found ${movieLists.results.length} lists for movie TMDB ID ${tmdbId}${language ? ` in ${language}` : ''}`);
            for (const list of movieLists.results) {
                await this.processList(list, video.id, language);
            }
            this.logger.log(`Successfully stored ${movieLists.results.length} lists for movie TMDB ID ${tmdbId}${language ? ` in ${language}` : ''}`);
        }
        catch (error) {
            this.logger.error(`Failed to store movie lists for TMDB ID ${tmdbId}`, error);
            throw error;
        }
    }
    async storeTvLists(tmdbId, mediaType, language) {
        try {
            const tmdb = (0, tmdb_client_1.getTmdbClient)();
            const video = await this.prisma.video.findFirst({
                where: { tmdbId },
            });
            if (!video) {
                this.logger.warn(`Video not found for TMDB ID ${tmdbId}`);
                return;
            }
            this.logger.log(`TV shows don't support lists in the same way as movies. Skipping lists for TV TMDB ID ${tmdbId}`);
            return;
        }
        catch (error) {
            this.logger.error(`Failed to store TV lists for TMDB ID ${tmdbId}`, error);
            throw error;
        }
    }
    async processList(listData, videoId, language) {
        try {
            const list = await this.prisma.list.upsert({
                where: { tmdbId: listData.id },
                update: {
                    listType: listData.list_type,
                    itemCount: listData.item_count,
                    favoriteCount: listData.favorite_count,
                    posterPath: listData.poster_path,
                    iso6391: listData.iso_639_1,
                },
                create: {
                    tmdbId: listData.id,
                    name: listData.name,
                    description: listData.description,
                    listType: listData.list_type,
                    itemCount: listData.item_count,
                    favoriteCount: listData.favorite_count,
                    posterPath: listData.poster_path,
                    iso6391: listData.iso_639_1,
                },
            });
            if (language) {
                const [iso6391, iso31661] = language.split('-');
                const normalizedIso6391 = (0, language_utils_1.normalizeIso6391)(iso6391);
                const normalizedIso31661 = (0, language_utils_1.normalizeIso31661)(iso31661);
                await this.prisma.listTranslation.upsert({
                    where: {
                        listId_iso6391_iso31661: {
                            listId: list.id,
                            iso6391: normalizedIso6391,
                            iso31661: normalizedIso31661,
                        },
                    },
                    update: {
                        name: listData.name,
                        description: listData.description,
                    },
                    create: {
                        listId: list.id,
                        iso6391: normalizedIso6391,
                        iso31661: normalizedIso31661,
                        name: listData.name,
                        englishName: listData.name,
                        description: listData.description,
                    },
                });
            }
            await this.prisma.videoList.upsert({
                where: {
                    videoId_listId: {
                        videoId,
                        listId: list.id,
                    },
                },
                update: {},
                create: {
                    videoId,
                    listId: list.id,
                },
            });
            this.logger.debug(`Processed list ${listData.name} (TMDB ID: ${listData.id}) for video ${videoId}${language ? ` in ${language}` : ''}`);
        }
        catch (error) {
            this.logger.error(`Failed to process list ${listData.name} (TMDB ID: ${listData.id})`, error);
            throw error;
        }
    }
    async storeListTranslations(listTmdbId, translationsData) {
        try {
            const list = await this.prisma.list.findFirst({
                where: { tmdbId: listTmdbId },
            });
            if (!list) {
                this.logger.warn(`List not found for TMDB ID ${listTmdbId}`);
                return;
            }
            for (const translation of translationsData) {
                const normalizedIso6391 = (0, language_utils_1.normalizeIso6391)(translation.iso_639_1 || 'en');
                const normalizedIso31661 = (0, language_utils_1.normalizeIso31661)(translation.iso_3166_1 || 'US');
                await this.prisma.listTranslation.upsert({
                    where: {
                        listId_iso6391_iso31661: {
                            listId: list.id,
                            iso6391: normalizedIso6391,
                            iso31661: normalizedIso31661,
                        },
                    },
                    update: {
                        name: translation.data?.name,
                        englishName: translation.english_name,
                        description: translation.data?.description,
                    },
                    create: {
                        listId: list.id,
                        iso6391: normalizedIso6391,
                        iso31661: normalizedIso31661,
                        name: translation.data?.name,
                        englishName: translation.english_name,
                        description: translation.data?.description,
                    },
                });
            }
            this.logger.log(`Stored ${translationsData.length} translations for list TMDB ID ${listTmdbId}`);
        }
        catch (error) {
            this.logger.error(`Failed to store list translations for TMDB ID ${listTmdbId}`, error);
            throw error;
        }
    }
    async getVideoLists(videoId) {
        try {
            const videoLists = await this.prisma.videoList.findMany({
                where: { videoId },
                include: {
                    list: {
                        include: {
                            translations: true,
                        },
                    },
                },
            });
            return videoLists.map(vl => ({
                ...vl.list,
                translations: vl.list.translations,
            }));
        }
        catch (error) {
            this.logger.error(`Failed to get lists for video ID ${videoId}`, error);
            throw error;
        }
    }
};
exports.TMDBListsService = TMDBListsService;
exports.TMDBListsService = TMDBListsService = TMDBListsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TMDBListsService);
//# sourceMappingURL=tmdb-lists.service.js.map