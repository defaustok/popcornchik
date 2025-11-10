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
exports.LocalTmdbReviewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma.service");
const local_tmdb_base_service_1 = require("./local-tmdb-base.service");
let LocalTmdbReviewsService = class LocalTmdbReviewsService extends local_tmdb_base_service_1.LocalTmdbBaseService {
    constructor(prisma) {
        super(prisma);
    }
    async getMovieReviews(movieId, language, page = 1) {
        const video = await this.prisma.video.findUnique({
            where: { id: movieId },
            include: {
                reviews: {
                    include: {
                        review: true,
                    },
                    orderBy: {
                        id: 'desc',
                    },
                },
            },
        });
        if (!video) {
            return null;
        }
        const pageSize = 20;
        const totalResults = video.reviews?.length || 0;
        const totalPages = Math.ceil(totalResults / pageSize);
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedReviews = video.reviews?.slice(startIndex, endIndex) || [];
        return {
            id: video.id,
            page,
            results: paginatedReviews.map((review) => this.formatReviewForResponse(review)),
            total_pages: totalPages,
            total_results: totalResults,
        };
    }
    async getTvReviews(tvId, language, page = 1) {
        return this.getMovieReviews(tvId, language, page);
    }
};
exports.LocalTmdbReviewsService = LocalTmdbReviewsService;
exports.LocalTmdbReviewsService = LocalTmdbReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LocalTmdbReviewsService);
//# sourceMappingURL=local-tmdb-reviews.service.js.map