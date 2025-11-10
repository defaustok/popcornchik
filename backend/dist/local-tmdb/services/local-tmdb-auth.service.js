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
exports.LocalTmdbAuthService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
let LocalTmdbAuthService = class LocalTmdbAuthService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createRequestToken() {
        const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        return {
            success: true,
            expires_at: new Date(Date.now() + 1000 * 60 * 60).toISOString(),
            request_token: token,
        };
    }
    async createSession(requestToken) {
        const sessionId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        return {
            success: true,
            session_id: sessionId,
        };
    }
    async deleteSession(sessionId) {
        return {
            success: true,
        };
    }
    async validateKey(apiKey) {
        return {
            success: true,
        };
    }
};
exports.LocalTmdbAuthService = LocalTmdbAuthService;
exports.LocalTmdbAuthService = LocalTmdbAuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbAuthService);
//# sourceMappingURL=local-tmdb-auth.service.js.map