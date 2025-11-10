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
exports.ImdbService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../db/prisma.service");
const tmdb_data_aggregator_service_1 = require("./tmdb-data-aggregator.service");
const tmdb_details_service_1 = require("./services/tmdb-details.service");
const tmdb_credits_service_1 = require("./services/tmdb-credits.service");
const tmdb_storage_service_1 = require("./services/tmdb-storage.service");
let ImdbService = class ImdbService {
    prisma;
    tmdbDataAggregator;
    tmdbDetailsService;
    tmdbCreditsService;
    tmdbStorageService;
    constructor(prisma, tmdbDataAggregator, tmdbDetailsService, tmdbCreditsService, tmdbStorageService) {
        this.prisma = prisma;
        this.tmdbDataAggregator = tmdbDataAggregator;
        this.tmdbDetailsService = tmdbDetailsService;
        this.tmdbCreditsService = tmdbCreditsService;
        this.tmdbStorageService = tmdbStorageService;
    }
    async getMovieDetails(tmdbId, language = 'en-US') {
        try {
            const details = await this.tmdbDetailsService.fetchDetails(tmdbId, 'movie', language);
            return details;
        }
        catch (error) {
            throw new Error(`Failed to fetch movie details: ${error.message}`);
        }
    }
    async getMovieCredits(tmdbId, language = 'en-US') {
        try {
            return await this.tmdbCreditsService.fetchCredits(tmdbId, 'movie', language);
        }
        catch (error) {
            throw new Error(`Failed to fetch movie credits: ${error.message}`);
        }
    }
    async getTVDetails(tmdbId, language = 'en-US') {
        try {
            return await this.tmdbDetailsService.fetchDetails(tmdbId, 'tv', language);
        }
        catch (error) {
            throw new Error(`Failed to fetch TV details: ${error.message}`);
        }
    }
    async getTVCredits(tmdbId, language = 'en-US') {
        try {
            return await this.tmdbCreditsService.fetchCredits(tmdbId, 'tv', language);
        }
        catch (error) {
            throw new Error(`Failed to fetch TV credits: ${error.message}`);
        }
    }
    async searchMoviesAndTV(query, type, page = 1, includeAdult = true, language = 'en-US') {
        try {
            let searchUrl;
            if (!process.env.TMDB_API_KEY) {
                throw new Error('TMDB API key is not configured');
            }
            const params = new URLSearchParams({
                api_key: process.env.TMDB_API_KEY,
                query: query,
                page: page.toString(),
                include_adult: includeAdult.toString(),
                language: language,
            });
            if (type && type !== 'multi') {
                searchUrl = `https://api.themoviedb.org/3/search/${type}?${params.toString()}`;
            }
            else {
                searchUrl = `https://api.themoviedb.org/3/search/multi?${params.toString()}`;
            }
            const response = await fetch(searchUrl);
            const data = await response.json();
            if (!data.results || data.results.length === 0) {
                return {
                    results: [],
                    totalPages: 0,
                    totalResults: 0,
                    page: 1,
                };
            }
            const formattedResults = data.results
                .filter((item) => {
                if (type === 'movie') {
                    return !item.media_type || item.media_type === 'movie';
                }
                if (type === 'tv') {
                    return !item.media_type || item.media_type === 'tv';
                }
                return item.media_type === 'movie' || item.media_type === 'tv';
            })
                .map((item) => {
                const itemType = item.media_type || type;
                if (itemType === 'movie') {
                    const movieItem = item;
                    return {
                        id: movieItem.id,
                        imdbId: null,
                        originalTitle: movieItem.original_title || movieItem.title,
                        description: movieItem.overview,
                        releaseDate: movieItem.release_date,
                        posterPath: movieItem.poster_path,
                        backdropPath: movieItem.backdrop_path,
                        voteAverage: movieItem.vote_average,
                        voteCount: movieItem.vote_count,
                        type: 'movie',
                        popularity: movieItem.popularity,
                        genreIds: movieItem.genre_ids || [],
                    };
                }
                else if (itemType === 'tv') {
                    const tvItem = item;
                    return {
                        id: tvItem.id,
                        imdbId: null,
                        originalTitle: tvItem.original_name || tvItem.name,
                        description: tvItem.overview,
                        releaseDate: tvItem.first_air_date,
                        posterPath: tvItem.poster_path,
                        backdropPath: tvItem.backdrop_path,
                        voteAverage: tvItem.vote_average,
                        voteCount: tvItem.vote_count,
                        type: 'tv',
                        popularity: tvItem.popularity,
                        genreIds: tvItem.genre_ids || [],
                    };
                }
                return null;
            })
                .filter(Boolean);
            return {
                results: formattedResults.filter((result) => result !== null),
                totalPages: data.total_pages,
                totalResults: data.total_results,
                page: data.page,
            };
        }
        catch (error) {
            throw new Error(`Failed to search movies/TV: ${error.message}`);
        }
    }
    async findByImdbId(imdbId, language = 'en-US') {
        try {
            if (!process.env.TMDB_API_KEY) {
                throw new Error('TMDB API key is not configured');
            }
            const searchResponse = await fetch(`https://api.themoviedb.org/3/find/${imdbId}?api_key=${process.env.TMDB_API_KEY}&external_source=imdb_id&language=${language}`);
            const searchData = await searchResponse.json();
            let tmdbData = null;
            let mediaType = null;
            let tmdbId = null;
            if (searchData.movie_results && searchData.movie_results.length > 0) {
                tmdbData = searchData.movie_results[0];
                mediaType = 'movie';
                tmdbId = tmdbData?.id ?? null;
            }
            else if (searchData.tv_results && searchData.tv_results.length > 0) {
                tmdbData = searchData.tv_results[0];
                mediaType = 'tv';
                tmdbId = tmdbData?.id ?? null;
            }
            return searchData;
        }
        catch (error) {
            throw new Error(`Failed to find TMDB content by IMDb ID: ${error.message}`);
        }
    }
    async getVideoByImdbId(imdbId) {
        return this.prisma.video.findUnique({
            where: { imdbId },
            include: { torrents: true },
        });
    }
    async createOrUpdateVideoWithImdb(ownerId, imdbId, magnetLinks) {
        let tmdbData = null;
        let mediaType = null;
        let tmdbId = null;
        try {
            const searchResponse = await fetch(`https://api.themoviedb.org/3/find/${imdbId}?api_key=${process.env.TMDB_API_KEY}&external_source=imdb_id`);
            const searchData = await searchResponse.json();
            if (searchData.movie_results && searchData.movie_results.length > 0) {
                tmdbData = searchData.movie_results[0];
                mediaType = 'movie';
                tmdbId = tmdbData?.id ?? null;
            }
            else if (searchData.tv_results && searchData.tv_results.length > 0) {
                tmdbData = searchData.tv_results[0];
                mediaType = 'tv';
                tmdbId = tmdbData?.id ?? null;
            }
            if (tmdbId && mediaType) {
            }
        }
        catch (error) {
            console.error(`Failed to fetch TMDB data for IMDb ID ${imdbId}: ${error.message}`);
        }
        let video = await this.getVideoByImdbId(imdbId);
        if (video) {
            if (tmdbId && mediaType) {
                try {
                    const enrichedData = await this.enrichVideoWithTMDBData(video.id, tmdbId, mediaType);
                    video = await this.prisma.video.update({
                        where: { id: video.id },
                        data: {
                            ...(enrichedData.tmdbId && { tmdbId: enrichedData.tmdbId }),
                            ...(enrichedData.originalTitle && {
                                originalTitle: enrichedData.originalTitle,
                            }),
                            ...(enrichedData.releaseDate && {
                                releaseDate: enrichedData.releaseDate,
                            }),
                            ...(enrichedData.voteAverage && {
                                voteAverage: enrichedData.voteAverage,
                            }),
                            ...(enrichedData.voteCount && {
                                voteCount: enrichedData.voteCount,
                            }),
                            ...(enrichedData.popularity && {
                                popularity: enrichedData.popularity,
                            }),
                            ...(enrichedData.runtime && { runtime: enrichedData.runtime }),
                            ...(enrichedData.status && { status: enrichedData.status }),
                            ...(enrichedData.budget && { budget: enrichedData.budget }),
                            ...(enrichedData.revenue && { revenue: enrichedData.revenue }),
                        },
                        include: { torrents: true, cast: true, crew: true },
                    });
                }
                catch (error) {
                    console.error(`Failed to enrich existing video with TMDB data: ${error.message}`);
                }
            }
            if (magnetLinks && magnetLinks.length > 0 && video) {
                for (const magnetUri of magnetLinks) {
                    await this.addTorrentLinkWithMetadata(video.id, magnetUri);
                }
            }
        }
        else {
            if (tmdbId && mediaType) {
                video = await this.createVideoWithTMDBEnrichment(ownerId, tmdbData
                    ? ('title' in tmdbData
                        ? tmdbData.title
                        : tmdbData.name) || 'Unknown Title'
                    : 'Unknown Title', tmdbData?.overview || undefined, false, imdbId, magnetLinks, tmdbId, mediaType);
            }
            else {
                video = await this.prisma.video.create({
                    data: {
                        ownerId,
                        originalTitle: 'Unknown Title',
                        isPublic: false,
                        imdbId,
                    },
                    include: { torrents: true },
                });
                if (magnetLinks && magnetLinks.length > 0) {
                    for (const magnetUri of magnetLinks) {
                        await this.addTorrentLinkWithMetadata(video.id, magnetUri);
                    }
                }
            }
        }
        if (!video) {
            throw new Error('Failed to create or update video');
        }
        return this.prisma.video.findUnique({
            where: { id: video.id },
            include: { torrents: true, cast: true, crew: true },
        });
    }
    async createVideoWithTMDBEnrichment(ownerId, originalTitle, description, isPublic = false, imdbId, magnetLinks, tmdbId, mediaType) {
        if (imdbId) {
            const existingVideo = await this.getVideoByImdbId(imdbId);
            if (existingVideo) {
                throw new Error('Video with this IMDB ID already exists');
            }
        }
        let enrichedData = {};
        let completeData = null;
        if (tmdbId && mediaType) {
            try {
                completeData = await this.tmdbDataAggregator.fetchCompleteData(tmdbId, mediaType);
                const mainLanguageData = completeData.details['en-US'];
                const mainCredits = completeData.credits['en-US'];
                enrichedData = {
                    ...mainLanguageData,
                    credits: mainCredits,
                };
            }
            catch (error) {
                console.error(`Failed to enrich video with TMDB data aggregator: ${error.message}`);
                try {
                    if (mediaType === 'movie') {
                        const movieDetails = await this.getMovieDetails(tmdbId);
                        const movieCredits = await this.getMovieCredits(tmdbId);
                        enrichedData = {
                            ...movieDetails,
                            credits: movieCredits,
                        };
                    }
                    else {
                        const tvDetails = await this.getTVDetails(tmdbId);
                        const tvCredits = await this.getTVCredits(tmdbId);
                        enrichedData = {
                            ...tvDetails,
                            credits: tvCredits,
                        };
                    }
                }
                catch (fallbackError) {
                    console.error(`Fallback also failed: ${fallbackError.message}`);
                }
            }
        }
        let collectionId = null;
        const belongsToCollection = enrichedData.belongsToCollection || enrichedData.belongs_to_collection;
        if (belongsToCollection) {
            const collection = await this.prisma.collection.upsert({
                where: { tmdbId: belongsToCollection.id },
                update: {
                    name: belongsToCollection.name,
                    posterPath: belongsToCollection.poster_path,
                    backdropPath: belongsToCollection.backdrop_path,
                },
                create: {
                    tmdbId: belongsToCollection.id,
                    name: belongsToCollection.name,
                    posterPath: belongsToCollection.poster_path,
                    backdropPath: belongsToCollection.backdrop_path,
                },
            });
            collectionId = collection.id;
        }
        const enrichedDataAny = enrichedData;
        const videoData = {
            ownerId,
            originalTitle: enrichedDataAny.title ||
                enrichedDataAny.name ||
                enrichedData.originalTitle ||
                enrichedDataAny.originalName ||
                originalTitle,
            isPublic,
            ...(tmdbId && { tmdbId }),
            ...(mediaType && { mediaType }),
            ...(enrichedData.releaseDate && {
                releaseDate: enrichedData.releaseDate,
            }),
            ...(enrichedData.posterPath && { posterPath: enrichedData.posterPath }),
            ...(enrichedData.backdropPath && {
                backdropPath: enrichedData.backdropPath,
            }),
            ...(enrichedData.voteAverage && {
                voteAverage: enrichedData.voteAverage,
            }),
            ...(enrichedData.voteCount && { voteCount: enrichedData.voteCount }),
            ...(enrichedData.popularity && { popularity: enrichedData.popularity }),
            ...(enrichedDataAny.runtime && { runtime: enrichedDataAny.runtime }),
            ...(enrichedData.status && { status: enrichedData.status }),
            ...(enrichedData.budget && {
                budget: enrichedData.budget,
            }),
            ...(enrichedData.revenue && {
                revenue: enrichedData.revenue,
            }),
            ...(enrichedData.adult !== undefined && {
                adult: enrichedData.adult,
            }),
            ...(enrichedData.video !== undefined && {
                video: enrichedData.video,
            }),
            ...(collectionId !== null && { collectionId }),
            ...((enrichedData.imdbId || imdbId) && {
                imdbId: enrichedData.imdbId || imdbId,
            }),
        };
        const video = await this.prisma.video.create({
            data: videoData,
            include: { cast: true, crew: true },
        });
        if (collectionId !== null) {
            await this.prisma.videoCollection.upsert({
                where: {
                    videoId_collectionId: {
                        videoId: video.id,
                        collectionId,
                    },
                },
                update: {},
                create: {
                    videoId: video.id,
                    collectionId,
                },
            });
            try {
                await this.tmdbDataAggregator.fetchAndStoreCollectionData(belongsToCollection.id, 'en-US');
            }
            catch (err) {
                console.error(`Failed to upsert CollectionPart for video ${video.id}: ${err?.message}`);
            }
        }
        const creditsData = enrichedData.credits;
        if (creditsData && creditsData.cast && creditsData.cast.length > 0) {
            try {
                await this.saveVideoCredits(video.id, creditsData, mediaType);
            }
            catch (error) {
                console.error(`Failed to save video credits: ${error.message}`);
            }
        }
        if (tmdbId && mediaType && completeData) {
            try {
                await this.tmdbStorageService.storeCompleteData(tmdbId, mediaType, completeData);
            }
            catch (error) {
                console.error(`Failed to store complete TMDB data: ${error.message}`);
            }
        }
        if (magnetLinks && magnetLinks.length > 0) {
            for (const magnetUri of magnetLinks) {
                await this.addTorrentLinkWithMetadata(video.id, magnetUri);
            }
        }
        return this.prisma.video.findUnique({
            where: { id: video.id },
            include: { torrents: true, cast: true, crew: true },
        });
    }
    async addTorrentLinkWithMetadata(videoId, magnetUri, label) {
        const infoHash = this.extractInfoHash(magnetUri);
        if (!infoHash) {
            throw new Error('Invalid magnet link');
        }
        let torrent = await this.prisma.torrent.findUnique({
            where: { infoHash: infoHash },
        });
        if (!torrent) {
            torrent = await this.prisma.torrent.create({
                data: {
                    infoHash: infoHash,
                    name: label || infoHash,
                    size: BigInt(0),
                },
            });
        }
        const existingLink = await this.prisma.videoTorrentLink.findUnique({
            where: {
                videoId_torrentId: {
                    videoId: videoId,
                    torrentId: torrent.id,
                },
            },
        });
        if (existingLink) {
            return;
        }
        try {
            await this.prisma.videoTorrentLink.create({
                data: {
                    videoId: videoId,
                    torrentId: torrent.id,
                },
            });
        }
        catch (error) {
            console.error('Database error creating torrent link:', error);
            throw new Error(`Failed to create torrent link: ${error.message}`);
        }
    }
    extractInfoHash(magnetUri) {
        const match = magnetUri.match(/xt=urn:btih:([a-fA-F0-9]{40})/);
        return match ? match[1] : null;
    }
    async enrichVideoWithTMDBData(videoId, tmdbId, mediaType, language = 'en-US') {
        try {
            let detailsData;
            let creditsData;
            if (mediaType === 'movie') {
                detailsData = await this.getMovieDetails(tmdbId, language);
                creditsData = await this.getMovieCredits(tmdbId, language);
            }
            else {
                detailsData = await this.getTVDetails(tmdbId, language);
                creditsData = await this.getTVCredits(tmdbId, language);
            }
            let collectionId = null;
            if (mediaType === 'movie' && detailsData.belongs_to_collection) {
                await this.tmdbDataAggregator.fetchAndStoreCollectionData(detailsData.belongs_to_collection.id, language);
                const collection = await this.prisma.collection.findUnique({
                    where: { tmdbId: detailsData.belongs_to_collection.id },
                });
                if (collection) {
                    collectionId = collection.id;
                }
            }
            const updatedVideo = await this.prisma.video.update({
                where: { id: videoId },
                data: {
                    tmdbId,
                    originalTitle: mediaType === 'movie'
                        ? detailsData.original_title
                        : detailsData.original_name,
                    releaseDate: mediaType === 'movie'
                        ? detailsData.release_date
                        : detailsData.first_air_date,
                    voteAverage: detailsData.vote_average,
                    voteCount: detailsData.vote_count,
                    popularity: detailsData.popularity,
                    runtime: mediaType === 'movie'
                        ? detailsData.runtime
                        : detailsData.episode_run_time?.[0] || null,
                    status: detailsData.status,
                    budget: detailsData.budget ? BigInt(detailsData.budget) : null,
                    revenue: detailsData.revenue ? BigInt(detailsData.revenue) : null,
                    adult: detailsData.adult || false,
                    video: detailsData.video || false,
                    collectionId: collectionId,
                    imdbId: detailsData.imdb_id || undefined,
                },
            });
            return updatedVideo;
        }
        catch (error) {
            console.error(`Failed to enrich video ${videoId} with TMDB data:`, error);
            throw error;
        }
    }
    async createOrUpdatePerson(personData) {
        try {
            return await this.prisma.person.upsert({
                where: { tmdbId: personData.id },
                update: {
                    profilePath: personData.profile_path,
                    popularity: personData.popularity,
                },
                create: {
                    tmdbId: personData.id,
                    profilePath: personData.profile_path,
                    popularity: personData.popularity,
                },
            });
        }
        catch (error) {
            console.error(`Failed to create/update person ${personData.id}:`, error);
            throw error;
        }
    }
    async saveVideoCredits(videoId, creditsData, mediaType = 'movie') {
        try {
            const cast = creditsData.cast || [];
            const crew = creditsData.crew || [];
            for (const castMember of cast) {
                try {
                    const person = await this.createOrUpdatePerson(castMember);
                    await this.prisma.videoCast.create({
                        data: {
                            videoId,
                            personId: person.id,
                            character: castMember.character,
                            order: castMember.order,
                        },
                    });
                }
                catch (error) {
                    console.error(`Failed to save cast credit for person ${castMember.id}:`, error);
                }
            }
            for (const crewMember of crew) {
                try {
                    const person = await this.createOrUpdatePerson(crewMember);
                    await this.prisma.videoCrew.create({
                        data: {
                            videoId,
                            personId: person.id,
                            department: crewMember.department,
                            job: crewMember.job,
                        },
                    });
                }
                catch (error) {
                    console.error(`Failed to save crew credit for person ${crewMember.id}:`, error);
                }
            }
        }
        catch (error) {
            console.error(`Failed to save video credits for video ${videoId}:`, error);
            throw error;
        }
    }
    imdbCache = new Map();
    async fetchIMDBData(torrentName) {
        try {
            const key = `imdb_data_${torrentName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
            if (this.imdbCache.has(key)) {
                return this.imdbCache.get(key);
            }
            const titleMatch = torrentName.match(/^(.+?)\s*\.\s*(\d{4})/);
            const title = titleMatch
                ? titleMatch[1].replace(/\./g, ' ').trim()
                : torrentName.replace(/\./g, ' ').trim();
            const year = titleMatch ? parseInt(titleMatch[2]) : null;
            if (!process.env.TMDB_API_KEY) {
                const result = {
                    success: false,
                    error: 'TMDB API key not configured',
                };
                this.imdbCache.set(key, result);
                return result;
            }
            const searchUrl = `https://api.themoviedb.org/3/search/multi?api_key=${process.env.TMDB_API_KEY}&query=${encodeURIComponent(title)}${year ? `&year=${year}` : ''}`;
            const searchResponse = await fetch(searchUrl);
            const searchData = await searchResponse.json();
            if (!searchData.results || searchData.results.length === 0) {
                const result = {
                    success: false,
                    error: 'No results found',
                };
                this.imdbCache.set(key, result);
                return result;
            }
            let bestMatch = searchData.results[0];
            if (year) {
                const yearMatch = searchData.results.find((result) => {
                    const releaseYear = 'release_date' in result && result.release_date
                        ? new Date(result.release_date).getFullYear()
                        : null;
                    const firstAirYear = 'first_air_date' in result && result.first_air_date
                        ? new Date(result.first_air_date).getFullYear()
                        : null;
                    return releaseYear === year || firstAirYear === year;
                });
                if (yearMatch) {
                    bestMatch = yearMatch;
                }
            }
            const mediaType = bestMatch.media_type;
            const detailUrl = `https://api.themoviedb.org/3/${mediaType}/${bestMatch.id}?api_key=${process.env.TMDB_API_KEY}`;
            const detailResponse = await fetch(detailUrl);
            const detailData = await detailResponse.json();
            const data = {
                success: true,
                data: {
                    tmdbId: detailData.id || 0,
                    originalTitle: mediaType === 'movie'
                        ? detailData.title || 'Unknown Title'
                        : detailData.name || 'Unknown Title',
                    releaseDate: mediaType === 'movie'
                        ? detailData.release_date || undefined
                        : detailData.first_air_date || undefined,
                    voteAverage: detailData.vote_average || 0,
                    voteCount: detailData.vote_count || 0,
                    status: detailData.status || 'Unknown',
                    imdbId: detailData.imdb_id || undefined,
                    mediaType: mediaType,
                },
            };
            this.imdbCache.set(key, data);
            return data;
        }
        catch (e) {
            const result = {
                success: false,
                error: e.message,
            };
            this.imdbCache.set(`imdb_data_${torrentName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, result);
            return result;
        }
    }
    clearCache() {
        this.imdbCache.clear();
    }
    getCacheStats() {
        return {
            size: this.imdbCache.size,
            keys: Array.from(this.imdbCache.keys()),
        };
    }
};
exports.ImdbService = ImdbService;
exports.ImdbService = ImdbService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        tmdb_data_aggregator_service_1.TMDBDataAggregatorService,
        tmdb_details_service_1.TMDBDetailsService,
        tmdb_credits_service_1.TMDBCreditsService,
        tmdb_storage_service_1.TMDBStorageService])
], ImdbService);
//# sourceMappingURL=imdb.service.js.map