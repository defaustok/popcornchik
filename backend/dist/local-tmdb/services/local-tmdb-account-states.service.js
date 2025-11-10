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
exports.LocalTmdbAccountStatesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
let LocalTmdbAccountStatesService = class LocalTmdbAccountStatesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMovieAccountStates(movieId, sessionId) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
        });
        if (!video) {
            return null;
        }
        return {
            id: movieId,
            favorite: false,
            rated: {
                value: false,
            },
            watchlist: false,
        };
    }
    async getTvAccountStates(tvId, sessionId) {
        return this.getMovieAccountStates(tvId, sessionId);
    }
};
exports.LocalTmdbAccountStatesService = LocalTmdbAccountStatesService;
exports.LocalTmdbAccountStatesService = LocalTmdbAccountStatesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbAccountStatesService);
//# sourceMappingURL=local-tmdb-account-states.service.js.map