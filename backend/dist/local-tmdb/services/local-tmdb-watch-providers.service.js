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
exports.LocalTmdbWatchProvidersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
let LocalTmdbWatchProvidersService = class LocalTmdbWatchProvidersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMovieWatchProviders(movieId) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                watchProviders: {
                    include: {
                        provider: true,
                    },
                },
            },
        });
        if (!video) {
            return null;
        }
        const providersByType = {
            buy: [],
            rent: [],
            flatrate: [],
        };
        video.watchProviders?.forEach((provider) => {
            const providerData = {
                logo_path: provider.provider.logoPath,
                provider_id: provider.provider.id,
                provider_name: provider.provider.name,
                display_priority: 0,
            };
            if (provider.providerType === 'buy') {
                providersByType.buy.push(providerData);
            }
            else if (provider.providerType === 'rent') {
                providersByType.rent.push(providerData);
            }
            else if (provider.providerType === 'flatrate') {
                providersByType.flatrate.push(providerData);
            }
        });
        return {
            id: video.id,
            results: {
                US: providersByType,
            },
        };
    }
    async getTvWatchProviders(tvId) {
        return this.getMovieWatchProviders(tvId);
    }
};
exports.LocalTmdbWatchProvidersService = LocalTmdbWatchProvidersService;
exports.LocalTmdbWatchProvidersService = LocalTmdbWatchProvidersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbWatchProvidersService);
//# sourceMappingURL=local-tmdb-watch-providers.service.js.map