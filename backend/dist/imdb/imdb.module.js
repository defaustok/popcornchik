"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImdbModule = void 0;
const common_1 = require("@nestjs/common");
const imdb_service_1 = require("./imdb.service");
const imdb_controller_1 = require("./imdb.controller");
const db_module_1 = require("../db/db.module");
const tmdb_data_aggregator_service_1 = require("./tmdb-data-aggregator.service");
const tmdb_details_service_1 = require("./services/tmdb-details.service");
const tmdb_credits_service_1 = require("./services/tmdb-credits.service");
const tmdb_images_service_1 = require("./services/tmdb-images.service");
const tmdb_keywords_service_1 = require("./services/tmdb-keywords.service");
const tmdb_videos_service_1 = require("./services/tmdb-videos.service");
const tmdb_translations_service_1 = require("./services/tmdb-translations.service");
const tmdb_reviews_service_1 = require("./services/tmdb-reviews.service");
const tmdb_recommendations_service_1 = require("./services/tmdb-recommendations.service");
const tmdb_alternative_titles_service_1 = require("./services/tmdb-alternative-titles.service");
const tmdb_external_ids_service_1 = require("./services/tmdb-external-ids.service");
const tmdb_watch_providers_service_1 = require("./services/tmdb-watch-providers.service");
const tmdb_collections_service_1 = require("./services/tmdb-collections.service");
const tmdb_storage_service_1 = require("./services/tmdb-storage.service");
const tmdb_lists_service_1 = require("./services/tmdb-lists.service");
const tmdb_popular_service_1 = require("./services/tmdb-popular.service");
const tmdb_top_rated_service_1 = require("./services/tmdb-top-rated.service");
const tmdb_trending_service_1 = require("./services/tmdb-trending.service");
let ImdbModule = class ImdbModule {
};
exports.ImdbModule = ImdbModule;
exports.ImdbModule = ImdbModule = __decorate([
    (0, common_1.Module)({
        imports: [db_module_1.DbModule],
        providers: [
            imdb_service_1.ImdbService,
            tmdb_data_aggregator_service_1.TMDBDataAggregatorService,
            tmdb_details_service_1.TMDBDetailsService,
            tmdb_credits_service_1.TMDBCreditsService,
            tmdb_images_service_1.TMDBImagesService,
            tmdb_keywords_service_1.TMDBKeywordsService,
            tmdb_videos_service_1.TMDBVideosService,
            tmdb_translations_service_1.TMDBTranslationsService,
            tmdb_reviews_service_1.TMDBReviewsService,
            tmdb_recommendations_service_1.TMDBRecommendationsService,
            tmdb_alternative_titles_service_1.TMDBAlternativeTitlesService,
            tmdb_external_ids_service_1.TMDBExternalIdsService,
            tmdb_watch_providers_service_1.TMDBWatchProvidersService,
            tmdb_collections_service_1.TMDBCollectionsService,
            tmdb_storage_service_1.TMDBStorageService,
            tmdb_lists_service_1.TMDBListsService,
            tmdb_popular_service_1.TMDBPopularService,
            tmdb_top_rated_service_1.TMDBTopRatedService,
            tmdb_trending_service_1.TMDBTrendingService,
        ],
        controllers: [imdb_controller_1.ImdbController],
        exports: [imdb_service_1.ImdbService, tmdb_data_aggregator_service_1.TMDBDataAggregatorService, tmdb_popular_service_1.TMDBPopularService, tmdb_top_rated_service_1.TMDBTopRatedService, tmdb_trending_service_1.TMDBTrendingService],
    })
], ImdbModule);
//# sourceMappingURL=imdb.module.js.map