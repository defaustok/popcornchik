import { Module } from '@nestjs/common';
import { VideosService } from './videos.service';
import { VideosController } from './videos.controller';
import { DbModule } from '../db/db.module';
import { AuthModule } from '../auth/auth.module';
import { TorrentsModule } from '../torrents/torrents.module';
import { ImdbModule } from '../imdb/imdb.module';

@Module({
  imports: [DbModule, AuthModule, TorrentsModule, ImdbModule],
  providers: [VideosService],
  controllers: [VideosController],
  exports: [VideosService],
})
export class VideosModule {}
