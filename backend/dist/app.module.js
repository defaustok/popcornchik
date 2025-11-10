"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const torrents_module_1 = require("./torrents/torrents.module");
const db_module_1 = require("./db/db.module");
const auth_controller_1 = require("./auth.controller");
const system_controller_1 = require("./system.controller");
const cache_controller_1 = require("./cache.controller");
const auth_module_1 = require("./auth/auth.module");
const videos_module_1 = require("./videos/videos.module");
const imdb_module_1 = require("./imdb/imdb.module");
const local_tmdb_module_1 = require("./local-tmdb/local-tmdb.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            db_module_1.DbModule,
            torrents_module_1.TorrentsModule,
            auth_module_1.AuthModule,
            videos_module_1.VideosModule,
            imdb_module_1.ImdbModule,
            local_tmdb_module_1.LocalTmdbModule,
        ],
        controllers: [
            app_controller_1.AppController,
            auth_controller_1.AuthController,
            system_controller_1.SystemController,
            cache_controller_1.CacheController,
        ],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map