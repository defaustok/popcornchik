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
exports.LocalTmdbImagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const local_tmdb_base_service_1 = require("./local-tmdb-base.service");
let LocalTmdbImagesService = class LocalTmdbImagesService extends local_tmdb_base_service_1.LocalTmdbBaseService {
    constructor(prisma) {
        super(prisma);
    }
    async getMovieImages(movieId, language, includeImageLanguage) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                images: {
                    include: {
                        image: true,
                    },
                },
            },
        });
        if (!video) {
            return null;
        }
        const backdrops = video.images?.filter((img) => img.imageType === 'backdrop') || [];
        const logos = video.images?.filter((img) => img.imageType === 'logo') || [];
        const posters = video.images?.filter((img) => img.imageType === 'poster') || [];
        return {
            id: video.id,
            backdrops: backdrops.map((img) => this.formatImageForResponse(img, 'backdrop')),
            logos: logos.map((img) => this.formatImageForResponse(img, 'logo')),
            posters: posters.map((img) => this.formatImageForResponse(img, 'poster')),
        };
    }
    async getTvImages(tvId, language, includeImageLanguage) {
        return this.getMovieImages(tvId, language, includeImageLanguage);
    }
};
exports.LocalTmdbImagesService = LocalTmdbImagesService;
exports.LocalTmdbImagesService = LocalTmdbImagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbImagesService);
//# sourceMappingURL=local-tmdb-images.service.js.map