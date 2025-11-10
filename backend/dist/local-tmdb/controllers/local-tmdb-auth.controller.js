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
exports.LocalTmdbAuthController = void 0;
const common_1 = require("@nestjs/common");
const local_tmdb_auth_service_1 = require("../services/local-tmdb-auth.service");
let LocalTmdbAuthController = class LocalTmdbAuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    async createRequestToken() {
        return this.authService.createRequestToken();
    }
    async createSession(requestToken) {
        if (!requestToken) {
            return { status_code: 400, status_message: 'Request token is required' };
        }
        return this.authService.createSession(requestToken);
    }
    async deleteSession(sessionId) {
        if (!sessionId) {
            return { status_code: 400, status_message: 'Session ID is required' };
        }
        return this.authService.deleteSession(sessionId);
    }
    async validateKey(apiKey) {
        if (!apiKey) {
            return { status_code: 400, status_message: 'API key is required' };
        }
        return this.authService.validateKey(apiKey);
    }
};
exports.LocalTmdbAuthController = LocalTmdbAuthController;
__decorate([
    (0, common_1.Get)('authentication/token/new'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LocalTmdbAuthController.prototype, "createRequestToken", null);
__decorate([
    (0, common_1.Post)('authentication/session/new'),
    __param(0, (0, common_1.Body)('request_token')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAuthController.prototype, "createSession", null);
__decorate([
    (0, common_1.Post)('authentication/session'),
    __param(0, (0, common_1.Body)('session_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAuthController.prototype, "deleteSession", null);
__decorate([
    (0, common_1.Get)('authentication'),
    __param(0, (0, common_1.Query)('api_key')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTmdbAuthController.prototype, "validateKey", null);
exports.LocalTmdbAuthController = LocalTmdbAuthController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [local_tmdb_auth_service_1.LocalTmdbAuthService])
], LocalTmdbAuthController);
//# sourceMappingURL=local-tmdb-auth.controller.js.map