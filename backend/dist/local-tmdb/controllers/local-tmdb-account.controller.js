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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalTmdbAccountController = void 0;
const common_1 = require("@nestjs/common");
const local_tmdb_account_service_1 = require("../services/local-tmdb-account.service");
let LocalTmdbAccountController = class LocalTmdbAccountController {
    accountService;
    constructor(accountService) {
        this.accountService = accountService;
    }
    async getAccountDetails(sessionId) {
        if (!sessionId) {
            return { status_code: 401, status_message: 'Session ID required' };
        }
        const accountDetails = await this.accountService.getAccountDetails(sessionId);
        return accountDetails;
    }
    async getFavoriteMovies(accountId, sessionId, page, language) {
        const accountIdNum = parseInt(accountId, 10);
        if (isNaN(accountIdNum)) {
            return { status_code: 404, status_message: 'Account not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const favorites = await this.accountService.getFavoriteMovies(accountIdNum, pageNum, language);
        return favorites;
    }
    async getFavoriteTvShows(accountId, sessionId, page, language) {
        const accountIdNum = parseInt(accountId, 10);
        if (isNaN(accountIdNum)) {
            return { status_code: 404, status_message: 'Account not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const favorites = await this.accountService.getFavoriteTvShows(accountIdNum, pageNum, language);
        return favorites;
    }
    async getWatchlistMovies(accountId, sessionId, page, language) {
        const accountIdNum = parseInt(accountId, 10);
        if (isNaN(accountIdNum)) {
            return { status_code: 404, status_message: 'Account not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const watchlist = await this.accountService.getWatchlistMovies(accountIdNum, pageNum, language);
        return watchlist;
    }
    async getWatchlistTvShows(accountId, sessionId, page, language) {
        const accountIdNum = parseInt(accountId, 10);
        if (isNaN(accountIdNum)) {
            return { status_code: 404, status_message: 'Account not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const watchlist = await this.accountService.getWatchlistTvShows(accountIdNum, pageNum, language);
        return watchlist;
    }
    async getRatedMovies(accountId, sessionId, page, language) {
        const accountIdNum = parseInt(accountId, 10);
        if (isNaN(accountIdNum)) {
            return { status_code: 404, status_message: 'Account not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const rated = await this.accountService.getRatedMovies(accountIdNum, pageNum, language);
        return rated;
    }
    async getRatedTvShows(accountId, sessionId, page, language) {
        const accountIdNum = parseInt(accountId, 10);
        if (isNaN(accountIdNum)) {
            return { status_code: 404, status_message: 'Account not found' };
        }
        const pageNum = page ? parseInt(page, 10) : 1;
        if (isNaN(pageNum) || pageNum < 1) {
            return { status_code: 400, status_message: 'Invalid page parameter' };
        }
        const rated = await this.accountService.getRatedTvShows(accountIdNum, pageNum, language);
        return rated;
    }
};
exports.LocalTmdbAccountController = LocalTmdbAccountController;
__decorate([
    (0, common_1.Get)('account'),
    __param(0, (0, common_1.Query)('session_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAccountController.prototype, "getAccountDetails", null);
__decorate([
    (0, common_1.Get)('account/:account_id/favorite/movies'),
    __param(0, (0, common_1.Param)('account_id')),
    __param(1, (0, common_1.Query)('session_id')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAccountController.prototype, "getFavoriteMovies", null);
__decorate([
    (0, common_1.Get)('account/:account_id/favorite/tv'),
    __param(0, (0, common_1.Param)('account_id')),
    __param(1, (0, common_1.Query)('session_id')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAccountController.prototype, "getFavoriteTvShows", null);
__decorate([
    (0, common_1.Get)('account/:account_id/watchlist/movies'),
    __param(0, (0, common_1.Param)('account_id')),
    __param(1, (0, common_1.Query)('session_id')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAccountController.prototype, "getWatchlistMovies", null);
__decorate([
    (0, common_1.Get)('account/:account_id/watchlist/tv'),
    __param(0, (0, common_1.Param)('account_id')),
    __param(1, (0, common_1.Query)('session_id')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAccountController.prototype, "getWatchlistTvShows", null);
__decorate([
    (0, common_1.Get)('account/:account_id/rated/movies'),
    __param(0, (0, common_1.Param)('account_id')),
    __param(1, (0, common_1.Query)('session_id')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAccountController.prototype, "getRatedMovies", null);
__decorate([
    (0, common_1.Get)('account/:account_id/rated/tv'),
    __param(0, (0, common_1.Param)('account_id')),
    __param(1, (0, common_1.Query)('session_id')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAccountController.prototype, "getRatedTvShows", null);
exports.LocalTmdbAccountController = LocalTmdbAccountController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_account_service_1.LocalTmdbAccountService])
], LocalTmdbAccountController);
//# sourceMappingURL=local-tmdb-account.controller.js.map