import { Module } from '@nestjs/common';
import { ImdbService } from './imdb.service';
import { ImdbController } from './imdb.controller';
import { DbModule } from '../db/db.module';
import { TMDBDataAggregatorService } from './tmdb-data-aggregator.service';
import { TMDBDetailsService } from './services/tmdb-details.service';
import { TMDBCreditsService } from './services/tmdb-credits.service';
import { TMDBImagesService } from './services/tmdb-images.service';
import { TMDBKeywordsService } from './services/tmdb-keywords.service';
import { TMDBVideosService } from './services/tmdb-videos.service';
import { TMDBTranslationsService } from './services/tmdb-translations.service';
import { TMDBReviewsService } from './services/tmdb-reviews.service';
import { TMDBRecommendationsService } from './services/tmdb-recommendations.service';
import { TMDBAlternativeTitlesService } from './services/tmdb-alternative-titles.service';
import { TMDBExternalIdsService } from './services/tmdb-external-ids.service';
import { TMDBWatchProvidersService } from './services/tmdb-watch-providers.service';
import { TMDBCollectionsService } from './services/tmdb-collections.service';
import { TMDBStorageService } from './services/tmdb-storage.service';
import { TMDBListsService } from './services/tmdb-lists.service';
import { TMDBPopularService } from './services/tmdb-popular.service';
import { TMDBTopRatedService } from './services/tmdb-top-rated.service';
import { TMDBTrendingService } from './services/tmdb-trending.service';

@Module({
  imports: [DbModule],
  providers: [
    ImdbService,
    TMDBDataAggregatorService,
    TMDBDetailsService,
    TMDBCreditsService,
    TMDBImagesService,
    TMDBKeywordsService,
    TMDBVideosService,
    TMDBTranslationsService,
    TMDBReviewsService,
    TMDBRecommendationsService,
    TMDBAlternativeTitlesService,
    TMDBExternalIdsService,
    TMDBWatchProvidersService,
    TMDBCollectionsService,
    TMDBStorageService,
    TMDBListsService,
    TMDBPopularService,
    TMDBTopRatedService,
    TMDBTrendingService,
  ],
  controllers: [ImdbController],
  exports: [ImdbService, TMDBDataAggregatorService, TMDBPopularService, TMDBTopRatedService, TMDBTrendingService],
})
export class ImdbModule {}
