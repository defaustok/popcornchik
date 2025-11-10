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
exports.SystemController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const torrents_service_1 = require("./torrents/torrents.service");
let SystemController = class SystemController {
    torrents;
    constructor(torrents) {
        this.torrents = torrents;
    }
    health() {
        return this.torrents.systemHealth();
    }
    async disk() {
        const { stdout, stderr } = await this.torrents.diskStats();
        return { stdout, stderr };
    }
};
exports.SystemController = SystemController;
__decorate([
    (0, common_1.Get)('health'),
    (0, swagger_1.ApiOperation)({
        summary: 'System health check',
        description: 'Returns the current health status of the system',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'System health status',
        schema: {
            type: 'object',
            properties: {
                status: { type: 'string', example: 'healthy' },
                timestamp: {
                    type: 'string',
                    format: 'date-time',
                    example: '2023-01-01T00:00:00.000Z',
                },
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SystemController.prototype, "health", null);
__decorate([
    (0, common_1.Get)('disk'),
    (0, swagger_1.ApiOperation)({
        summary: 'Disk statistics',
        description: 'Returns disk usage statistics for the system',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Disk usage statistics',
        schema: {
            type: 'object',
            properties: {
                stdout: { type: 'string', description: 'Command output' },
                stderr: { type: 'string', description: 'Command errors' },
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SystemController.prototype, "disk", null);
exports.SystemController = SystemController = __decorate([
    (0, swagger_1.ApiTags)('System'),
    (0, common_1.Controller)('api/system'),
    __metadata("design:paramtypes", [torrents_service_1.TorrentsService])
], SystemController);
//# sourceMappingURL=system.controller.js.map