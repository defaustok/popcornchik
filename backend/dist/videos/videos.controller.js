"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideosController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const videos_service_1 = require("./videos.service");
const torrents_service_1 = require("../torrents/torrents.service");
const imdb_service_1 = require("../imdb/imdb.service");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const language_utils_1 = require("../common/utils/language.utils");
let VideosController = class VideosController {
    videos;
    torrents;
    imdbService;
    constructor(videos, torrents, imdbService) {
        this.videos = videos;
        this.torrents = torrents;
        this.imdbService = imdbService;
    }
    async localizeVideoData(video, language) {
        if (language === 'en-US' || !video.tmdbId) {
            console.log(`Skipping localization: language=${language}, tmdbId=${video.tmdbId}`);
            return video;
        }
        try {
            console.log(`Attempting localization: tmdbId=${video.tmdbId}, language=${language}`);
            const translation = await this.videos.getTMDBTranslation(video.tmdbId, language);
            console.log(`Translation result:`, translation);
            if (translation && (translation.title || translation.overview)) {
                const localizedVideo = { ...video };
                localizedVideo.title =
                    translation.title || translation.name || video.originalTitle;
                localizedVideo.description = translation.overview;
                if (video.mediaType === 'movie') {
                    localizedVideo.originalTitle =
                        translation.title || video.originalTitle;
                }
                else if (video.mediaType === 'tv') {
                    localizedVideo.originalTitle =
                        translation.name || video.originalTitle;
                }
                if (translation.posterPath) {
                    localizedVideo.posterPath = translation.posterPath;
                    console.log(`Applied localized poster path: ${translation.posterPath}`);
                }
                if (translation.backdropPath) {
                    localizedVideo.backdropPath = translation.backdropPath;
                    console.log(`Applied localized backdrop path: ${translation.backdropPath}`);
                }
                console.log(`Localization successful: original title="${video.originalTitle}", localized title="${localizedVideo.title}"`);
                return localizedVideo;
            }
            else {
                console.log(`No translation found or empty translation data`);
            }
        }
        catch (error) {
            console.error(`Failed to localize video data for language ${language}:`, error);
        }
        console.log(`Returning original video (no localization applied)`);
        return video;
    }
    async list(scope, req) {
        const isMine = scope === 'mine';
        if (isMine) {
            const userId = Number(req?.user?.userId || 0);
            if (!userId)
                return [];
            return this.videos.listMyVideos(userId);
        }
        return this.videos.listPublicVideos();
    }
    async create(title, description, isPublic, imdbId, magnetLinks, tmdbId, mediaType, req, res) {
        const userId = Number(req?.user?.userId || 0);
        if (!userId)
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        if (!tmdbId && !imdbId)
            return res
                .status(400)
                .json({ success: false, error: 'Either tmdbId or imdbId is required' });
        try {
            const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Request timeout - TMDB enrichment taking too long')), 60000));
            const video = await Promise.race([
                this.imdbService.createVideoWithTMDBEnrichment(userId, String(title || ''), String(description || ''), Boolean(isPublic), imdbId || undefined, magnetLinks || [], tmdbId ? Number(tmdbId) : undefined, mediaType || undefined),
                timeoutPromise
            ]);
            return res.status(201).json({ success: true, video });
        }
        catch (error) {
            console.error('Error creating video with TMDB enrichment:', error);
            if (error.message === 'Request timeout - TMDB enrichment taking too long') {
                return res.status(408).json({
                    success: false,
                    error: 'Request timeout - TMDB enrichment is taking too long. The video is being processed in the background.'
                });
            }
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async getTrending(type, page, timeWindow, lang, req, res) {
        try {
            const pageNum = page ? parseInt(page, 10) : 1;
            if (isNaN(pageNum) || pageNum < 1) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid page number' });
            }
            const mediaType = type || 'all';
            const window = timeWindow || 'week';
            const language = (0, language_utils_1.normalizeLanguageCode)(lang || 'en-US');
            if (!language || language.length < 2) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid language format. Expected format: xx-XX (e.g., en-US, uk-UK)',
                });
            }
            const videos = await this.videos.listPublicVideos();
            let filteredVideos = videos;
            if (mediaType !== 'all') {
                filteredVideos = videos.filter((video) => video.mediaType === mediaType);
            }
            const localizedVideos = await Promise.all(filteredVideos.map((video) => this.localizeVideoData(video, language)));
            const pageSize = 20;
            const startIndex = (pageNum - 1) * pageSize;
            const endIndex = startIndex + pageSize;
            const paginatedVideos = localizedVideos.slice(startIndex, endIndex);
            return res.json({
                success: true,
                page: pageNum,
                results: paginatedVideos,
                total_pages: Math.ceil(filteredVideos.length / pageSize),
                total_results: filteredVideos.length,
            });
        }
        catch (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }
    async getPopular(type, page, lang, req, res) {
        try {
            const pageNum = page ? parseInt(page, 10) : 1;
            if (isNaN(pageNum) || pageNum < 1) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid page number' });
            }
            const mediaType = type || 'all';
            const language = (0, language_utils_1.normalizeLanguageCode)(lang || 'en-US');
            if (!language || language.length < 2) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid language format. Expected format: xx-XX (e.g., en-US, uk-UK)',
                });
            }
            const videos = await this.videos.listPublicVideos();
            let filteredVideos = videos;
            if (mediaType !== 'all') {
                filteredVideos = videos.filter((video) => video.mediaType === mediaType);
            }
            filteredVideos.sort((a, b) => (b.voteAverage || 0) - (a.voteAverage || 0));
            const localizedVideos = await Promise.all(filteredVideos.map((video) => this.localizeVideoData(video, language)));
            const pageSize = 20;
            const startIndex = (pageNum - 1) * pageSize;
            const endIndex = startIndex + pageSize;
            const paginatedVideos = localizedVideos.slice(startIndex, endIndex);
            return res.json({
                success: true,
                page: pageNum,
                results: paginatedVideos,
                total_pages: Math.ceil(filteredVideos.length / pageSize),
                total_results: filteredVideos.length,
            });
        }
        catch (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }
    async getTopRated(type, page, lang, req, res) {
        try {
            const pageNum = page ? parseInt(page, 10) : 1;
            if (isNaN(pageNum) || pageNum < 1) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid page number' });
            }
            const mediaType = type || 'all';
            const language = (0, language_utils_1.normalizeLanguageCode)(lang || 'en-US');
            if (!language || language.length < 2) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid language format. Expected format: xx-XX (e.g., en-US, uk-UK)',
                });
            }
            const videos = await this.videos.listPublicVideos();
            let filteredVideos = videos.filter((video) => (video.voteCount || 0) >= 100);
            if (mediaType !== 'all') {
                filteredVideos = filteredVideos.filter((video) => video.mediaType === mediaType);
            }
            filteredVideos.sort((a, b) => (b.voteAverage || 0) - (a.voteAverage || 0));
            const localizedVideos = await Promise.all(filteredVideos.map((video) => this.localizeVideoData(video, language)));
            const pageSize = 20;
            const startIndex = (pageNum - 1) * pageSize;
            const endIndex = startIndex + pageSize;
            const paginatedVideos = localizedVideos.slice(startIndex, endIndex);
            return res.json({
                success: true,
                page: pageNum,
                results: paginatedVideos,
                total_pages: Math.ceil(filteredVideos.length / pageSize),
                total_results: filteredVideos.length,
            });
        }
        catch (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }
    async searchVideos(query, type, page, includeAdult, lang, req, res) {
        try {
            if (!query || query.trim().length === 0) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Query parameter is required' });
            }
            const normalizedLang = (0, language_utils_1.normalizeLanguageCode)(lang || 'en-US');
            const language = normalizedLang && normalizedLang.length >= 2 ? normalizedLang : 'en-US';
            const pageNum = page ? parseInt(page, 10) : 1;
            if (isNaN(pageNum) || pageNum < 1) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid page number' });
            }
            const searchQuery = query.toLowerCase().trim();
            const mediaType = type || 'all';
            const adultContent = includeAdult === 'true';
            const allVideos = await this.videos.listPublicVideos();
            const searchResults = allVideos.filter((video) => {
                const titleMatch = video.originalTitle
                    ?.toLowerCase()
                    .includes(searchQuery);
                const imdbIdMatch = video.imdbId?.toLowerCase().includes(searchQuery);
                const textMatch = titleMatch || imdbIdMatch;
                const typeMatch = mediaType === 'all' || video.mediaType === mediaType;
                const adultMatch = adultContent || true;
                return textMatch && typeMatch && adultMatch;
            });
            searchResults.sort((a, b) => {
                const aTitleMatch = a.originalTitle?.toLowerCase().includes(searchQuery)
                    ? 1
                    : 0;
                const bTitleMatch = b.originalTitle?.toLowerCase().includes(searchQuery)
                    ? 1
                    : 0;
                if (aTitleMatch !== bTitleMatch) {
                    return bTitleMatch - aTitleMatch;
                }
                return (b.voteAverage || 0) - (a.voteAverage || 0);
            });
            const localizedResults = await Promise.all(searchResults.map((video) => this.localizeVideoData(video, language)));
            const pageSize = 20;
            const startIndex = (pageNum - 1) * pageSize;
            const endIndex = startIndex + pageSize;
            const paginatedVideos = localizedResults.slice(startIndex, endIndex);
            return res.json({
                success: true,
                page: pageNum,
                results: paginatedVideos,
                total_pages: Math.ceil(searchResults.length / pageSize),
                total_results: searchResults.length,
                language: language,
            });
        }
        catch (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }
    async get(id, lang, req, res) {
        try {
            const videoId = Number(id);
            if (!id || isNaN(videoId) || videoId <= 0) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid video ID' });
            }
            const normalizedLang = (0, language_utils_1.normalizeLanguageCode)(lang || 'en-US');
            const language = normalizedLang && normalizedLang.length >= 2 ? normalizedLang : 'en-US';
            const video = await this.videos.getVideo(videoId);
            if (!video)
                return res.status(404).json({ success: false, error: 'Not found' });
            const userId = Number(req?.user?.userId || 0);
            if (!video.isPublic && video.ownerId !== userId)
                return res.status(403).json({ success: false, error: 'Forbidden' });
            const localizedVideo = await this.localizeVideoData(video, language);
            return res.json({
                success: true,
                video: localizedVideo,
                language: language,
            });
        }
        catch (error) {
            console.error(`Error getting video ${id}:`, error.message);
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async addLink(id, magnetUri, label, req, res) {
        const userId = Number(req?.user?.userId || 0);
        const videoId = Number(id);
        if (!videoId || isNaN(videoId)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid video ID' });
        }
        const video = await this.videos.getVideo(videoId);
        if (!video)
            return res.status(404).json({ success: false, error: 'Video not found' });
        if (video.ownerId !== userId)
            return res.status(403).json({ success: false, error: 'Forbidden' });
        if (!magnetUri)
            return res
                .status(400)
                .json({ success: false, error: 'magnetUri is required' });
        res.setTimeout(60000);
        try {
            const updated = await this.videos.addTorrentLinkWithMetadata(video.id, String(magnetUri), String(label || ''));
            if (!updated) {
                return res.status(404).json({
                    success: false,
                    error: 'Video not found after adding torrent',
                });
            }
            const wasAdded = updated.torrents.some((torrentLink) => torrentLink.torrent?.infoHash ===
                this.videos.extractInfoHash(String(magnetUri)));
            if (!wasAdded) {
                return res.json({
                    success: true,
                    video: updated,
                    message: 'Torrent already exists for this video',
                });
            }
            return res.json({ success: true, video: updated });
        }
        catch (error) {
            console.error('Error adding torrent:', error);
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async addMultipleLinks(id, magnetLinks, req, res) {
        const userId = Number(req?.user?.userId || 0);
        const videoId = Number(id);
        if (!videoId || isNaN(videoId)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid video ID' });
        }
        const video = await this.videos.getVideo(videoId);
        if (!video)
            return res.status(404).json({ success: false, error: 'Video not found' });
        if (video.ownerId !== userId)
            return res.status(403).json({ success: false, error: 'Forbidden' });
        if (!magnetLinks ||
            !Array.isArray(magnetLinks) ||
            magnetLinks.length === 0) {
            return res
                .status(400)
                .json({ success: false, error: 'magnetLinks array is required' });
        }
        try {
            const updated = await this.videos.addTorrentsToExistingVideo(video.id, userId, magnetLinks);
            return res.json({ success: true, video: updated });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async uploadAndAttach(id, file, label, req, res) {
        const userId = Number(req?.user?.userId || 0);
        const videoId = Number(id);
        if (!videoId || isNaN(videoId)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid video ID' });
        }
        const video = await this.videos.getVideo(videoId);
        if (!video)
            return res.status(404).json({ success: false, error: 'Video not found' });
        if (video.ownerId !== userId)
            return res.status(403).json({ success: false, error: 'Forbidden' });
        if (!file)
            return res
                .status(400)
                .json({ success: false, error: 'No file uploaded' });
        try {
            const data = fs.readFileSync(file.path);
            const torrent = await this.torrents.loadTorrentFromBuffer(data);
            fs.unlink(file.path, () => { });
            const magnetUri = `magnet:?xt=urn:btih:${torrent.infoHash}`;
            const updated = await this.videos.addTorrentLink(video.id, magnetUri, String(label || file.originalname || ''));
            return res.json({ success: true, video: updated });
        }
        catch (e) {
            return res.status(500).json({ success: false, error: e.message });
        }
    }
    async removeLink(id, linkId, req, res) {
        const userId = Number(req?.user?.userId || 0);
        const videoId = Number(id);
        const linkIdNum = Number(linkId);
        if (!videoId || isNaN(videoId)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid video ID' });
        }
        if (!linkIdNum || isNaN(linkIdNum)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid torrent link ID' });
        }
        const video = await this.videos.getVideo(videoId);
        if (!video)
            return res.status(404).json({ success: false, error: 'Video not found' });
        if (video.ownerId !== userId)
            return res.status(403).json({ success: false, error: 'Forbidden' });
        try {
            await this.videos.removeTorrentLink(video.id, linkIdNum);
            return res.json({ success: true });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async updateVideo(id, body, req, res) {
        const userId = Number(req?.user?.userId || 0);
        const videoId = Number(id);
        if (!videoId || isNaN(videoId)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid video ID' });
        }
        const video = await this.videos.getVideo(videoId);
        if (!video)
            return res.status(404).json({ success: false, error: 'Video not found' });
        if (video.ownerId !== userId)
            return res.status(403).json({ success: false, error: 'Forbidden' });
        try {
            const updated = await this.videos.updateVideo(video.id, userId, body);
            return res.json({ success: true, video: updated });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async deleteVideo(id, req, res) {
        const userId = Number(req?.user?.userId || 0);
        const videoId = Number(id);
        if (!videoId || isNaN(videoId)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid video ID' });
        }
        const video = await this.videos.getVideo(videoId);
        if (!video)
            return res.status(404).json({ success: false, error: 'Video not found' });
        if (video.ownerId !== userId)
            return res.status(403).json({ success: false, error: 'Forbidden' });
        try {
            await this.videos.deleteVideo(video.id, userId);
            return res.json({ success: true });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async upvoteTorrent(linkId, req, res) {
        const userId = Number(req?.user?.userId || 0);
        const linkIdNum = Number(linkId);
        if (!linkIdNum || isNaN(linkIdNum)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid torrent link ID' });
        }
        try {
            const torrent = await this.videos.upvoteTorrent(linkIdNum);
            return res.json({ success: true, torrent });
        }
        catch (error) {
            return res.status(404).json({ success: false, error: error.message });
        }
    }
    async downvoteTorrent(id, torrentId, req, res) {
        const userId = Number(req?.user?.userId || 0);
        const videoId = Number(id);
        const torrentIdNum = Number(torrentId);
        if (!videoId || isNaN(videoId)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid video ID' });
        }
        if (!torrentIdNum || isNaN(torrentIdNum)) {
            return res
                .status(400)
                .json({ success: false, error: 'Invalid torrent ID' });
        }
        const video = await this.videos.getVideo(videoId);
        if (!video)
            return res.status(404).json({ success: false, error: 'Video not found' });
        try {
            const torrent = await this.videos.downvoteTorrent(torrentIdNum);
            return res.json({ success: true, torrent });
        }
        catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
    }
    async getTorrentVotes(linkId, req, res) {
        try {
            const votes = await this.videos.getTorrentVotes(Number(linkId));
            return res.json({ success: true, votes });
        }
        catch (error) {
            return res.status(404).json({ success: false, error: error.message });
        }
    }
    async getSimilar(id, page, lang, req, res) {
        try {
            const videoId = Number(id);
            if (isNaN(videoId)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid video ID' });
            }
            const pageNum = page ? parseInt(page, 10) : 1;
            if (isNaN(pageNum) || pageNum < 1) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid page number' });
            }
            const normalizedLang = (0, language_utils_1.normalizeLanguageCode)(lang || 'en-US');
            const language = normalizedLang && normalizedLang.length >= 2 ? normalizedLang : 'en-US';
            const targetVideo = await this.videos.getVideo(videoId);
            if (!targetVideo) {
                return res
                    .status(404)
                    .json({ success: false, error: 'Video not found' });
            }
            const allVideos = await this.videos.listPublicVideos();
            const similarVideos = allVideos.filter((video) => {
                if (video.id === videoId)
                    return false;
                if (video.mediaType !== targetVideo.mediaType)
                    return false;
                const targetGenres = Array.isArray(targetVideo.genres)
                    ? targetVideo.genres.map((vg) => vg.genre)
                    : [];
                const videoGenres = Array.isArray(video.genres)
                    ? video.genres.map((vg) => vg.genre)
                    : [];
                const hasGenreOverlap = targetGenres.some((targetGenre) => videoGenres.some((videoGenre) => targetGenre.id === videoGenre.id));
                return hasGenreOverlap;
            });
            similarVideos.sort((a, b) => (b.voteAverage || 0) - (a.voteAverage || 0));
            const localizedVideos = await Promise.all(similarVideos.map((video) => this.localizeVideoData(video, language)));
            const pageSize = 20;
            const startIndex = (pageNum - 1) * pageSize;
            const endIndex = startIndex + pageSize;
            const paginatedVideos = localizedVideos.slice(startIndex, endIndex);
            return res.json({
                success: true,
                page: pageNum,
                results: paginatedVideos,
                total_pages: Math.ceil(similarVideos.length / pageSize),
                total_results: similarVideos.length,
                language: language,
            });
        }
        catch (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }
    async getRecommendations(id, page, lang, req, res) {
        try {
            const videoId = Number(id);
            if (isNaN(videoId)) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid video ID' });
            }
            const pageNum = page ? parseInt(page, 10) : 1;
            if (isNaN(pageNum) || pageNum < 1) {
                return res
                    .status(400)
                    .json({ success: false, error: 'Invalid page number' });
            }
            const normalizedLang = (0, language_utils_1.normalizeLanguageCode)(lang || 'en-US');
            const language = normalizedLang && normalizedLang.length >= 2 ? normalizedLang : 'en-US';
            const targetVideo = await this.videos.getVideo(videoId);
            if (!targetVideo) {
                return res
                    .status(404)
                    .json({ success: false, error: 'Video not found' });
            }
            const allVideos = await this.videos.listPublicVideos();
            const recommendations = allVideos.filter((video) => {
                if (video.id === videoId)
                    return false;
                return video.mediaType === targetVideo.mediaType;
            });
            recommendations.sort((a, b) => {
                const scoreA = (a.voteAverage || 0) * 0.7 + (a.popularity || 0) * 0.3;
                const scoreB = (b.voteAverage || 0) * 0.7 + (b.popularity || 0) * 0.3;
                return scoreB - scoreA;
            });
            const localizedRecommendations = await Promise.all(recommendations.map((video) => this.localizeVideoData(video, language)));
            const pageSize = 20;
            const startIndex = (pageNum - 1) * pageSize;
            const endIndex = startIndex + pageSize;
            const paginatedVideos = localizedRecommendations.slice(startIndex, endIndex);
            return res.json({
                success: true,
                page: pageNum,
                results: paginatedVideos,
                total_pages: Math.ceil(recommendations.length / pageSize),
                total_results: recommendations.length,
                language: language,
            });
        }
        catch (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }
};
exports.VideosController = VideosController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'List videos',
        description: 'Get a list of videos. Public videos for all users, or personal videos for authenticated users.',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'scope',
        required: false,
        enum: ['mine', 'public'],
        description: 'Filter videos by scope. Use "mine" for personal videos (requires auth), omit for public videos',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of videos retrieved successfully',
        schema: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    id: { type: 'number', example: 1 },
                    title: {
                        type: 'string',
                        example: 'The Lord of the Rings: The Fellowship of the Ring',
                    },
                    overview: {
                        type: 'string',
                        example: 'A meek Hobbit from the Shire and eight companions set out on a journey...',
                    },
                    imdbId: { type: 'string', example: 'tt0120737' },
                    tmdbId: { type: 'number', example: 120 },
                    mediaType: {
                        type: 'string',
                        enum: ['movie', 'tv'],
                        example: 'movie',
                    },
                    isPublic: { type: 'boolean', example: true },
                    ownerId: { type: 'number', example: 1 },
                    voteAverage: { type: 'number', example: 8.4 },
                    voteCount: { type: 'number', example: 25000 },
                    popularity: { type: 'number', example: 95.5 },
                    releaseDate: {
                        type: 'string',
                        format: 'date',
                        example: '2001-12-19',
                    },
                    runtime: { type: 'number', example: 178 },
                    genres: {
                        type: 'array',
                        items: { type: 'string' },
                        example: ['Adventure', 'Fantasy'],
                    },
                    posterPath: {
                        type: 'string',
                        example: '/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
                    },
                    backdropPath: {
                        type: 'string',
                        example: '/x2RS3uTcsJJ9IfjNPcgDmukoEcQ.jpg',
                    },
                    createdAt: {
                        type: 'string',
                        format: 'date-time',
                        example: '2024-01-01T00:00:00.000Z',
                    },
                    updatedAt: {
                        type: 'string',
                        format: 'date-time',
                        example: '2024-01-01T00:00:00.000Z',
                    },
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Invalid or missing JWT token',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Unauthorized' },
            },
        },
    }),
    __param(0, (0, common_1.Query)('scope')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "list", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)(),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a new video',
        description: 'Create a new video entry with TMDB enrichment. Requires authentication. Either TMDB ID or IMDB ID must be provided for automatic metadata enrichment.',
    }),
    (0, swagger_1.ApiBody)({
        description: 'Video creation data',
        schema: {
            type: 'object',
            required: ['title', 'isPublic'],
            properties: {
                title: {
                    type: 'string',
                    example: 'The Lord of the Rings: The Fellowship of the Ring',
                    description: 'Video title',
                },
                overview: {
                    type: 'string',
                    example: 'A meek Hobbit from the Shire and eight companions set out on a journey...',
                    description: 'Video overview',
                },
                isPublic: {
                    type: 'boolean',
                    example: true,
                    description: 'Whether the video is publicly accessible',
                },
                imdbId: {
                    type: 'string',
                    example: 'tt0120737',
                    description: 'IMDB ID for automatic TMDB enrichment (optional if tmdbId provided)',
                },
                tmdbId: {
                    type: 'number',
                    example: 120,
                    description: 'TMDB ID for automatic metadata enrichment (optional if imdbId provided)',
                },
                mediaType: {
                    type: 'string',
                    enum: ['movie', 'tv'],
                    example: 'movie',
                    description: 'Media type (required if tmdbId provided)',
                },
                magnetLinks: {
                    type: 'array',
                    items: { type: 'string', example: 'magnet:?xt=urn:btih:...' },
                    description: 'Array of magnet links for torrents',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Video created successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                video: {
                    type: 'object',
                    properties: {
                        id: { type: 'number', example: 1 },
                        title: {
                            type: 'string',
                            example: 'The Lord of the Rings: The Fellowship of the Ring',
                        },
                        overview: {
                            type: 'string',
                            example: 'A meek Hobbit from the Shire and eight companions set out on a journey...',
                        },
                        imdbId: { type: 'string', example: 'tt0120737' },
                        tmdbId: { type: 'number', example: 120 },
                        mediaType: {
                            type: 'string',
                            enum: ['movie', 'tv'],
                            example: 'movie',
                        },
                        isPublic: { type: 'boolean', example: true },
                        ownerId: { type: 'number', example: 1 },
                        voteAverage: { type: 'number', example: 8.4 },
                        voteCount: { type: 'number', example: 25000 },
                        popularity: { type: 'number', example: 95.5 },
                        releaseDate: {
                            type: 'string',
                            format: 'date',
                            example: '2001-12-19',
                        },
                        runtime: { type: 'number', example: 178 },
                        genres: {
                            type: 'array',
                            items: { type: 'string' },
                            example: ['Adventure', 'Fantasy'],
                        },
                        posterPath: {
                            type: 'string',
                            example: '/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
                        },
                        backdropPath: {
                            type: 'string',
                            example: '/x2RS3uTcsJJ9IfjNPcgDmukoEcQ.jpg',
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            example: '2024-01-01T00:00:00.000Z',
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            example: '2024-01-01T00:00:00.000Z',
                        },
                    },
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Missing required fields or invalid data',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: {
                    type: 'string',
                    example: 'Either tmdbId or imdbId is required',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Invalid or missing JWT token',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Unauthorized' },
            },
        },
    }),
    __param(0, (0, common_1.Body)('title')),
    __param(1, (0, common_1.Body)('description')),
    __param(2, (0, common_1.Body)('isPublic')),
    __param(3, (0, common_1.Body)('imdbId')),
    __param(4, (0, common_1.Body)('magnetLinks')),
    __param(5, (0, common_1.Body)('tmdbId')),
    __param(6, (0, common_1.Body)('mediaType')),
    __param(7, (0, common_1.Req)()),
    __param(8, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Boolean, String, Array, Number, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('trending'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get trending videos',
        description: 'Retrieve trending videos sorted by creation date (newest first). Supports filtering by media type and language localization.',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'type',
        required: false,
        enum: ['movie', 'tv', 'all'],
        description: 'Filter by media type. Default: all',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
        description: 'Page number for pagination. Default: 1',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'time_window',
        required: false,
        enum: ['day', 'week'],
        description: 'Time window for trending (currently not implemented). Default: week',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'lang',
        required: false,
        enum: ['en-US', 'ru-RU', 'uk-UK'],
        description: 'Language for localization. Default: en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Trending videos retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 1 },
                            title: {
                                type: 'string',
                                example: 'The Lord of the Rings: The Fellowship of the Ring',
                            },
                            overview: {
                                type: 'string',
                                example: 'A meek Hobbit from the Shire and eight companions set out on a journey...',
                            },
                            imdbId: { type: 'string', example: 'tt0120737' },
                            tmdbId: { type: 'number', example: 120 },
                            mediaType: {
                                type: 'string',
                                enum: ['movie', 'tv'],
                                example: 'movie',
                            },
                            isPublic: { type: 'boolean', example: true },
                            voteAverage: { type: 'number', example: 8.4 },
                            voteCount: { type: 'number', example: 25000 },
                            popularity: { type: 'number', example: 95.5 },
                            releaseDate: {
                                type: 'string',
                                format: 'date',
                                example: '2001-12-19',
                            },
                            runtime: { type: 'number', example: 178 },
                            genres: {
                                type: 'array',
                                items: { type: 'string' },
                                example: ['Adventure', 'Fantasy'],
                            },
                            posterPath: {
                                type: 'string',
                                example: '/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
                            },
                            backdropPath: {
                                type: 'string',
                                example: '/x2RS3uTcsJJ9IfjNPcgDmukoEcQ.jpg',
                            },
                        },
                    },
                },
                total_pages: { type: 'number', example: 5 },
                total_results: { type: 'number', example: 98 },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Invalid parameters',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Invalid page number' },
            },
        },
    }),
    __param(0, (0, common_1.Query)('type')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('time_window')),
    __param(3, (0, common_1.Query)('lang')),
    __param(4, (0, common_1.Req)()),
    __param(5, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "getTrending", null);
__decorate([
    (0, common_1.Get)('popular'),
    __param(0, (0, common_1.Query)('type')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('lang')),
    __param(3, (0, common_1.Req)()),
    __param(4, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "getPopular", null);
__decorate([
    (0, common_1.Get)('top-rated'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get top-rated videos',
        description: 'Retrieve top-rated videos sorted by TMDB vote average. Supports filtering by media type and language localization.',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'type',
        required: false,
        enum: ['movie', 'tv', 'all'],
        description: 'Filter by media type. Default: all',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
        description: 'Page number for pagination. Default: 1',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'lang',
        required: false,
        enum: ['en-US', 'ru-RU', 'uk-UK'],
        description: 'Language for localization. Default: en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Top-rated videos retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 1 },
                            title: { type: 'string', example: 'The Shawshank Redemption' },
                            description: {
                                type: 'string',
                                example: 'Two imprisoned men bond over a number of years...',
                            },
                            imdbId: { type: 'string', example: 'tt0111161' },
                            tmdbId: { type: 'number', example: 278 },
                            mediaType: {
                                type: 'string',
                                enum: ['movie', 'tv'],
                                example: 'movie',
                            },
                            isPublic: { type: 'boolean', example: true },
                            voteAverage: { type: 'number', example: 8.7 },
                            voteCount: { type: 'number', example: 25000 },
                            popularity: { type: 'number', example: 89.2 },
                            releaseDate: {
                                type: 'string',
                                format: 'date',
                                example: '1994-09-23',
                            },
                            runtime: { type: 'number', example: 142 },
                            genres: {
                                type: 'array',
                                items: { type: 'string' },
                                example: ['Drama'],
                            },
                            posterPath: {
                                type: 'string',
                                example: '/9O7gL3YgQLK8hwU6m0VH3W5UPjJ.jpg',
                            },
                            backdropPath: {
                                type: 'string',
                                example: '/xBKGJQsAIeweesB79KC89FpBrVr.jpg',
                            },
                        },
                    },
                },
                total_pages: { type: 'number', example: 5 },
                total_results: { type: 'number', example: 98 },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Invalid parameters',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Invalid page number' },
            },
        },
    }),
    __param(0, (0, common_1.Query)('type')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('lang')),
    __param(3, (0, common_1.Req)()),
    __param(4, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "getTopRated", null);
__decorate([
    (0, common_1.Get)('search'),
    (0, swagger_1.ApiOperation)({
        summary: 'Search videos',
        description: 'Search for videos by title, description, or other text fields. Supports filtering by media type, adult content, and language localization.',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'query',
        required: true,
        type: String,
        description: 'Search query text',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'type',
        required: false,
        enum: ['movie', 'tv', 'all'],
        description: 'Filter by media type. Default: all',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
        description: 'Page number for pagination. Default: 1',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'include_adult',
        required: false,
        enum: ['true', 'false'],
        description: 'Include adult content in search results. Default: false',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'lang',
        required: false,
        enum: ['en-US', 'ru-RU', 'uk-UK'],
        description: 'Language for localization. Default: en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Search results retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 1 },
                            title: {
                                type: 'string',
                                example: 'The Lord of the Rings: The Fellowship of the Ring',
                            },
                            overview: {
                                type: 'string',
                                example: 'A meek Hobbit from the Shire and eight companions set out on a journey...',
                            },
                            imdbId: { type: 'string', example: 'tt0120737' },
                            tmdbId: { type: 'number', example: 120 },
                            mediaType: {
                                type: 'string',
                                enum: ['movie', 'tv'],
                                example: 'movie',
                            },
                            isPublic: { type: 'boolean', example: true },
                            voteAverage: { type: 'number', example: 8.4 },
                            voteCount: { type: 'number', example: 25000 },
                            popularity: { type: 'number', example: 95.5 },
                            releaseDate: {
                                type: 'string',
                                format: 'date',
                                example: '2001-12-19',
                            },
                            runtime: { type: 'number', example: 178 },
                            genres: {
                                type: 'array',
                                items: { type: 'string' },
                                example: ['Adventure', 'Fantasy'],
                            },
                            posterPath: {
                                type: 'string',
                                example: '/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
                            },
                            backdropPath: {
                                type: 'string',
                                example: '/x2RS3uTcsJJ9IfjNPcgDmukoEcQ.jpg',
                            },
                        },
                    },
                },
                total_pages: { type: 'number', example: 5 },
                total_results: { type: 'number', example: 98 },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Missing or invalid parameters',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Search query is required' },
            },
        },
    }),
    __param(0, (0, common_1.Query)('query')),
    __param(1, (0, common_1.Query)('type')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('include_adult')),
    __param(4, (0, common_1.Query)('lang')),
    __param(5, (0, common_1.Req)()),
    __param(6, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "searchVideos", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get video by ID',
        description: 'Retrieve a specific video by its ID. Public videos can be accessed by anyone, while private videos require ownership. Supports language localization.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'Video ID',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'lang',
        required: false,
        enum: ['en-US', 'ru-RU', 'uk-UK'],
        description: 'Language for localization. Default: en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Video retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                video: {
                    type: 'object',
                    properties: {
                        id: { type: 'number', example: 1 },
                        title: {
                            type: 'string',
                            example: 'The Lord of the Rings: The Fellowship of the Ring',
                        },
                        overview: {
                            type: 'string',
                            example: 'A meek Hobbit from the Shire and eight companions set out on a journey...',
                        },
                        imdbId: { type: 'string', example: 'tt0120737' },
                        tmdbId: { type: 'number', example: 120 },
                        mediaType: {
                            type: 'string',
                            enum: ['movie', 'tv'],
                            example: 'movie',
                        },
                        isPublic: { type: 'boolean', example: true },
                        voteAverage: { type: 'number', example: 8.4 },
                        voteCount: { type: 'number', example: 25000 },
                        popularity: { type: 'number', example: 95.5 },
                        releaseDate: {
                            type: 'string',
                            format: 'date',
                            example: '2001-12-19',
                        },
                        runtime: { type: 'number', example: 178 },
                        genres: {
                            type: 'array',
                            items: { type: 'string' },
                            example: ['Adventure', 'Fantasy'],
                        },
                        posterPath: {
                            type: 'string',
                            example: '/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
                        },
                        backdropPath: {
                            type: 'string',
                            example: '/x2RS3uTcsJJ9IfjNPcgDmukoEcQ.jpg',
                        },
                        ownerId: { type: 'number', example: 1 },
                        torrents: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    id: { type: 'number', example: 1 },
                                    magnetUri: {
                                        type: 'string',
                                        example: 'magnet:?xt=urn:btih:...',
                                    },
                                    label: { type: 'string', example: '1080p' },
                                    size: { type: 'number', example: 2147483648 },
                                    seeders: { type: 'number', example: 150 },
                                    leechers: { type: 'number', example: 25 },
                                    uploadDate: {
                                        type: 'string',
                                        format: 'date-time',
                                        example: '2024-01-01T00:00:00.000Z',
                                    },
                                    upvotes: { type: 'number', example: 5 },
                                    downvotes: { type: 'number', example: 1 },
                                },
                            },
                        },
                        audioTracks: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    language: { type: 'string', example: 'en' },
                                    name: { type: 'string', example: 'English' },
                                },
                            },
                        },
                        subtitleTracks: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    language: { type: 'string', example: 'en' },
                                    name: { type: 'string', example: 'English' },
                                },
                            },
                        },
                    },
                },
                language: { type: 'string', example: 'en-US' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Invalid video ID',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Invalid video ID' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Video is private and user is not the owner',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Forbidden' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Video not found',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Not found' },
            },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('lang')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "get", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)(':id/torrents'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Add magnet link to video',
        description: 'Add a magnet link to an existing video. Only the video owner can add torrents.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'Video ID',
    }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                magnetUri: {
                    type: 'string',
                    example: 'magnet:?xt=urn:btih:1234567890abcdef1234567890abcdef12345678&dn=Movie+Title+2024+1080p&tr=udp://tracker.openbittorrent.com:80',
                    description: 'Magnet URI for the torrent',
                },
                label: {
                    type: 'string',
                    example: '1080p BluRay',
                    description: 'Label for the torrent (optional)',
                },
            },
            required: ['magnetUri'],
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Magnet link added successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                video: {
                    type: 'object',
                    description: 'Updated video object with new torrent',
                },
                message: {
                    type: 'string',
                    example: 'Torrent already exists for this video',
                    description: 'Optional message when torrent already exists',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Invalid parameters',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'magnetUri is required' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Authentication required',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Unauthorized' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - User is not the video owner',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Forbidden' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Video not found',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Video not found' },
            },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('magnetUri')),
    __param(2, (0, common_1.Body)('label')),
    __param(3, (0, common_1.Req)()),
    __param(4, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "addLink", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)(':id/torrents/batch'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('magnetLinks')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "addMultipleLinks", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)(':id/torrents/upload'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload .torrent file to video',
        description: 'Upload a .torrent file and attach it to an existing video. Only the video owner can upload torrents. Maximum file size: 5MB.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'Video ID',
    }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                torrentFile: {
                    type: 'string',
                    format: 'binary',
                    description: '.torrent file to upload (max 5MB)',
                },
                label: {
                    type: 'string',
                    example: '1080p BluRay',
                    description: 'Label for the torrent (optional)',
                },
            },
            required: ['torrentFile'],
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Torrent file uploaded and attached successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                video: {
                    type: 'object',
                    description: 'Updated video object with new torrent',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Invalid file or parameters',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Only .torrent files are allowed' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Authentication required',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Unauthorized' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - User is not the video owner',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Forbidden' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Video not found',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Video not found' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal server error - File processing failed',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Failed to process torrent file' },
            },
        },
    }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('torrentFile', {
        storage: (0, multer_1.diskStorage)({
            destination: (req, file, cb) => {
                const uploads = path.join(process.cwd(), 'uploads');
                if (!fs.existsSync(uploads))
                    fs.mkdirSync(uploads, { recursive: true });
                cb(null, uploads);
            },
            filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
        }),
        fileFilter: (req, file, cb) => {
            if (!file.originalname.endsWith('.torrent'))
                cb(new Error('Only .torrent files are allowed'), false);
            else
                cb(null, true);
        },
        limits: { fileSize: 5 * 1024 * 1024 },
    })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)('label')),
    __param(3, (0, common_1.Req)()),
    __param(4, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "uploadAndAttach", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Delete)(':id/torrents/:linkId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('linkId')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "removeLink", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "updateVideo", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "deleteVideo", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)('torrents/:linkId/upvote'),
    __param(0, (0, common_1.Param)('linkId')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "upvoteTorrent", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)(':id/torrents/:torrentId/downvote'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('torrentId')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "downvoteTorrent", null);
__decorate([
    (0, common_1.Get)('torrents/:linkId/votes'),
    __param(0, (0, common_1.Param)('linkId')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "getTorrentVotes", null);
__decorate([
    (0, common_1.Get)(':id/similar'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get similar videos',
        description: 'Get videos similar to the specified video based on genre overlap and media type. Results are sorted by vote average (highest first).',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'Video ID to find similar videos for',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
        description: 'Page number for pagination. Default: 1',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'lang',
        required: false,
        enum: ['en-US', 'ru-RU', 'uk-UK'],
        description: 'Language for localization. Default: en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Similar videos retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 2 },
                            title: {
                                type: 'string',
                                example: 'The Lord of the Rings: The Two Towers',
                            },
                            description: {
                                type: 'string',
                                example: 'While Frodo and Sam edge closer to Mordor...',
                            },
                            imdbId: { type: 'string', example: 'tt0167261' },
                            tmdbId: { type: 'number', example: 121 },
                            mediaType: {
                                type: 'string',
                                enum: ['movie', 'tv'],
                                example: 'movie',
                            },
                            isPublic: { type: 'boolean', example: true },
                            voteAverage: { type: 'number', example: 8.7 },
                            voteCount: { type: 'number', example: 22000 },
                            popularity: { type: 'number', example: 92.3 },
                            releaseDate: {
                                type: 'string',
                                format: 'date',
                                example: '2002-12-18',
                            },
                            runtime: { type: 'number', example: 179 },
                            genres: {
                                type: 'array',
                                items: { type: 'string' },
                                example: ['Adventure', 'Fantasy'],
                            },
                            posterPath: {
                                type: 'string',
                                example: '/5VTN0w8Bd1yKlMV7Xa8jJb2qWAW.jpg',
                            },
                            backdropPath: {
                                type: 'string',
                                example: '/kWYIfOVPDJ9M1tVfT2jmbgnzXTH.jpg',
                            },
                        },
                    },
                },
                total_pages: { type: 'number', example: 3 },
                total_results: { type: 'number', example: 45 },
                language: { type: 'string', example: 'en-US' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Invalid parameters',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Invalid video ID' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Video not found',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Video not found' },
            },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('lang')),
    __param(3, (0, common_1.Req)()),
    __param(4, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "getSimilar", null);
__decorate([
    (0, common_1.Get)(':id/recommendations'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get video recommendations',
        description: 'Get video recommendations based on the same media type, sorted by a combination of vote average and popularity.',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        required: true,
        type: Number,
        description: 'Video ID to get recommendations for',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
        description: 'Page number for pagination. Default: 1',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'lang',
        required: false,
        enum: ['en-US', 'ru-RU', 'uk-UK'],
        description: 'Language for localization. Default: en-US',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Recommendations retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                page: { type: 'number', example: 1 },
                results: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'number', example: 3 },
                            title: {
                                type: 'string',
                                example: 'The Lord of the Rings: The Return of the King',
                            },
                            description: {
                                type: 'string',
                                example: "Gandalf and Aragorn lead the World of Men against Sauron's army...",
                            },
                            imdbId: { type: 'string', example: 'tt0167260' },
                            tmdbId: { type: 'number', example: 122 },
                            mediaType: {
                                type: 'string',
                                enum: ['movie', 'tv'],
                                example: 'movie',
                            },
                            isPublic: { type: 'boolean', example: true },
                            voteAverage: { type: 'number', example: 8.9 },
                            voteCount: { type: 'number', example: 28000 },
                            popularity: { type: 'number', example: 98.5 },
                            releaseDate: {
                                type: 'string',
                                format: 'date',
                                example: '2003-12-17',
                            },
                            runtime: { type: 'number', example: 201 },
                            genres: {
                                type: 'array',
                                items: { type: 'string' },
                                example: ['Adventure', 'Fantasy'],
                            },
                            posterPath: {
                                type: 'string',
                                example: '/rCzpDGLb4iI8pB7x6DX3l2YgS6m.jpg',
                            },
                            backdropPath: {
                                type: 'string',
                                example: '/8e2Jd1A6cVNjUmXlNHIyUfPDBfE.jpg',
                            },
                        },
                    },
                },
                total_pages: { type: 'number', example: 4 },
                total_results: { type: 'number', example: 67 },
                language: { type: 'string', example: 'en-US' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Invalid parameters',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Invalid video ID' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Video not found',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: false },
                error: { type: 'string', example: 'Video not found' },
            },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('lang')),
    __param(3, (0, common_1.Req)()),
    __param(4, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], VideosController.prototype, "getRecommendations", null);
exports.VideosController = VideosController = __decorate([
    (0, swagger_1.ApiTags)('Videos'),
    (0, common_1.Controller)('api/videos'),
    __metadata("design:paramtypes", [videos_service_1.VideosService,
        torrents_service_1.TorrentsService,
        imdb_service_1.ImdbService])
], VideosController);
//# sourceMappingURL=videos.controller.js.map