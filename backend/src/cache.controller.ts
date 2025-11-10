import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { TorrentsService } from './torrents/torrents.service';

@ApiTags('Cache Management')
@ApiBearerAuth()
@Controller('api/cache')
export class CacheController {
  constructor(private readonly torrents: TorrentsService) {}

  @Get('stats')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({
    summary: 'Get cache statistics',
    description: 'Returns memory usage statistics and cache limits',
  })
  @ApiResponse({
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
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async stats() {
    // Basic stats placeholder: active torrents and memory usage cap mirror
    const memoryUsage = process.memoryUsage();
    const rss = Math.round(memoryUsage.rss / 1024 / 1024);
    const limitMB = 5120; // 5GB limit analog from original description
    const usagePercent = Math.min(100, Math.round((rss / limitMB) * 100));
    return {
      success: true,
      memoryRSS_MB: rss,
      limitMB,
      usagePercent,
    };
  }

  @Post('clear')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({
    summary: 'Clear all cache',
    description: 'Clears all cached torrents and frees up memory',
  })
  @ApiResponse({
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
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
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

  @Post('clear-old')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({
    summary: 'Clear old cache entries',
    description: 'Removes cached torrents older than specified days',
  })
  @ApiBody({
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
  })
  @ApiResponse({
    status: 200,
    description: 'Old cache entries cleared successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async clearOld(@Body('days') days: number = 7) {
    const result = await this.torrents.clearOldCache(Number(days) || 7);
    return { success: true, ...result };
  }

  @Get('debug')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({
    summary: 'Get debug information',
    description: 'Returns detailed debug information about the cache',
  })
  @ApiResponse({
    status: 200,
    description: 'Debug information retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async debug() {
    const info = await this.torrents.debugCache();
    return { success: true, ...info };
  }
}
