"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalTmdbModule = void 0;
const common_1 = require("@nestjs/common");
const db_module_1 = require("../db/db.module");
const imdb_module_1 = require("../imdb/imdb.module");
const controllers_1 = require("./controllers");
const services_1 = require("./services");
let LocalTmdbModule = class LocalTmdbModule {
};
exports.LocalTmdbModule = LocalTmdbModule;
exports.LocalTmdbModule = LocalTmdbModule = __decorate([
    (0, common_1.Module)({
        imports: [db_module_1.DbModule, imdb_module_1.ImdbModule],
        controllers: [
            controllers_1.LocalTmdbTvController,
            controllers_1.LocalTmdbPopularController,
            controllers_1.LocalTmdbTopRatedController,
            controllers_1.LocalTmdbTrendingController,
            controllers_1.LocalTmdbDetailsController,
            controllers_1.LocalTmdbCreditsController,
            controllers_1.LocalTmdbImagesController,
            controllers_1.LocalTmdbVideosController,
            controllers_1.LocalTmdbReviewsController,
            controllers_1.LocalTmdbAlternativeTitlesController,
            controllers_1.LocalTmdbKeywordsController,
            controllers_1.LocalTmdbExternalIdsController,
            controllers_1.LocalTmdbTranslationsController,
            controllers_1.LocalTmdbRecommendationsController,
            controllers_1.LocalTmdbSimilarController,
            controllers_1.LocalTmdbWatchProvidersController,
            controllers_1.LocalTmdbListsController,
            controllers_1.LocalTmdbChangesController,
            controllers_1.LocalTmdbLatestController,
            controllers_1.LocalTmdbAccountStatesController,
            controllers_1.LocalTmdbAccountController,
            controllers_1.LocalTmdbAuthController,
        ],
        providers: [
            services_1.LocalTmdbBaseService,
            services_1.LocalTmdbDetailsService,
            services_1.LocalTmdbCreditsService,
            services_1.LocalTmdbImagesService,
            services_1.LocalTmdbVideosService,
            services_1.LocalTmdbReviewsService,
            services_1.LocalTmdbAlternativeTitlesService,
            services_1.LocalTmdbKeywordsService,
            services_1.LocalTmdbExternalIdsService,
            services_1.LocalTmdbTranslationsService,
            services_1.LocalTmdbRecommendationsService,
            services_1.LocalTmdbSimilarService,
            services_1.LocalTmdbWatchProvidersService,
            services_1.LocalTmdbListsService,
            services_1.LocalTmdbChangesService,
            services_1.LocalTmdbLatestService,
            services_1.LocalTmdbAccountStatesService,
            services_1.LocalTmdbAccountService,
            services_1.LocalTmdbAuthService,
            services_1.LocalTmdbPopularService,
            services_1.LocalTmdbTopRatedService,
            services_1.LocalTmdbTrendingService,
            services_1.LocalTmdbTvService,
        ],
    })
], LocalTmdbModule);
//# sourceMappingURL=local-tmdb.module.js.map