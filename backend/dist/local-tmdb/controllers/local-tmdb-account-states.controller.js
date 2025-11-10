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
exports.LocalTmdbAccountStatesController = void 0;
const common_1 = require("@nestjs/common");
const local_tmdb_account_states_service_1 = require("../services/local-tmdb-account-states.service");
let LocalTmdbAccountStatesController = class LocalTmdbAccountStatesController {
    accountStatesService;
    constructor(accountStatesService) {
        this.accountStatesService = accountStatesService;
    }
    async getMovieAccountStates(movieId, sessionId) {
        const movieIdNum = parseInt(movieId, 10);
        if (isNaN(movieIdNum)) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        const accountStates = await this.accountStatesService.getMovieAccountStates(movieIdNum, sessionId);
        if (!accountStates) {
            return { status_code: 404, status_message: 'Movie not found' };
        }
        return accountStates;
    }
    async getTvAccountStates(tvId, sessionId) {
        const tvIdNum = parseInt(tvId, 10);
        if (isNaN(tvIdNum)) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        const accountStates = await this.accountStatesService.getTvAccountStates(tvIdNum, sessionId);
        if (!accountStates) {
            return { status_code: 404, status_message: 'TV show not found' };
        }
        return accountStates;
    }
};
exports.LocalTmdbAccountStatesController = LocalTmdbAccountStatesController;
__decorate([
    (0, common_1.Get)('movie/:movie_id/account_states'),
    __param(0, (0, common_1.Param)('movie_id')),
    __param(1, (0, common_1.Query)('session_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAccountStatesController.prototype, "getMovieAccountStates", null);
__decorate([
    (0, common_1.Get)('tv/:tv_id/account_states'),
    __param(0, (0, common_1.Param)('tv_id')),
    __param(1, (0, common_1.Query)('session_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAccountStatesController.prototype, "getTvAccountStates", null);
exports.LocalTmdbAccountStatesController = LocalTmdbAccountStatesController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_account_states_service_1.LocalTmdbAccountStatesService])
], LocalTmdbAccountStatesController);
//# sourceMappingURL=local-tmdb-account-states.controller.js.map