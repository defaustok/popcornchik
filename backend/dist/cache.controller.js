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
exports.CacheController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const torrents_service_1 = require("./torrents/torrents.service");
let CacheController = class CacheController {
    torrents;
    constructor(torrents) {
        this.torrents = torrents;
    }
    async stats() {
        const memoryUsage = process.memoryUsage();
        const rss = Math.round(memoryUsage.rss / 1024 / 1024);
        const limitMB = 5120;
        const usagePercent = Math.min(100, Math.round((rss / limitMB) * 100));
        return {
            success: true,
            memoryRSS_MB: rss,
            limitMB,
            usagePercent,
        };
    }
    async clearAll() {
        const result = await this.torrents.clearAllCache();
        return {
            success: true,
            message: 'Cache cleared using WebTorrent API',
            destroyedTorrents: result.destroyedTorrents,
            freedFromTorrents: result.freedFromTorrents,
            freedFromTorrentsFormatted: result.freedFromTorrentsFormatted,
        };
    }
    async clearOld(days = 7) {
        const result = await this.torrents.clearOldCache(Number(days) || 7);
        return { success: true, ...result };
    }
    async debug() {
        const info = await this.torrents.debugCache();
        return { success: true, ...info };
    }
};
exports.CacheController = CacheController;
__decorate([
    (0, common_1.Get)('stats'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, swagger_1.ApiOperation)({
        summary: 'Get cache statistics',
        description: 'Returns memory usage statistics and cache limits',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Cache statistics retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                memoryRSS_MB: { type: 'number', example: 512 },
                limitMB: { type: 'number', example: 5120 },
                usagePercent: { type: 'number', example: 10 },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CacheController.prototype, "stats", null);
__decorate([
    (0, common_1.Post)('clear'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, swagger_1.ApiOperation)({
        summary: 'Clear all cache',
        description: 'Clears all cached torrents and frees up memory',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Cache cleared successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
                message: {
                    type: 'string',
                    example: 'Cache cleared using WebTorrent API',
                },
                destroyedTorrents: { type: 'number', example: 15 },
                freedFromTorrents: { type: 'number', example: 1073741824 },
                freedFromTorrentsFormatted: { type: 'string', example: '1.0 GB' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CacheController.prototype, "clearAll", null);
__decorate([
    (0, common_1.Post)('clear-old'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, swagger_1.ApiOperation)({
        summary: 'Clear old cache entries',
        description: 'Removes cached torrents older than specified days',
    }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                days: {
                    type: 'number',
                    description: 'Age threshold in days',
                    example: 7,
                    default: 7,
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Old cache entries cleared successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    __param(0, (0, common_1.Body)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CacheController.prototype, "clearOld", null);
__decorate([
    (0, common_1.Get)('debug'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, swagger_1.ApiOperation)({
        summary: 'Get debug information',
        description: 'Returns detailed debug information about the cache',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Debug information retrieved successfully',
        schema: {
            type: 'object',
            properties: {
                success: { type: 'boolean', example: true },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CacheController.prototype, "debug", null);
exports.CacheController = CacheController = __decorate([
    (0, swagger_1.ApiTags)('Cache Management'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('api/cache'),
    __metadata("design:paramtypes", [torrents_service_1.TorrentsService])
], CacheController);
//# sourceMappingURL=cache.controller.js.map