import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TorrentsModule } from './torrents/torrents.module';
import { DbModule } from './db/db.module';
import { AuthController } from './auth.controller';
import { SystemController } from './system.controller';
import { CacheController } from './cache.controller';
import { AuthModule } from './auth/auth.module';
import { VideosModule } from './videos/videos.module';
import { ImdbModule } from './imdb/imdb.module';
import { LocalTmdbModule } from './local-tmdb/local-tmdb.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DbModule,
    TorrentsModule,
    AuthModule,
    VideosModule,
    ImdbModule,
    LocalTmdbModule,
  ],
  controllers: [
    AppController,
    AuthController,
    SystemController,
    CacheController,
  ],
  providers: [AppService],
})
export class AppModule {}
