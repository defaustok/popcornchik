import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbVideosService } from '../services/local-tmdb-videos.service';

@ApiTags('TMDB Local API - Videos')
@Controller()
export class LocalTmdbVideosController {
  constructor(private readonly videosService: LocalTmdbVideosService) {}

  @Get('movie/:movie_id/videos')
  @ApiOperation({
    summary: 'Get movie videos',
    description: 'Retrieve video content (trailers, teasers, clips) for a specific movie by its ID.',
  })
  @ApiParam({
    name: 'movie_id',
    description: 'The ID of the movie',
    required: true,
    type: 'integer',
    example: 550,
  })
  @ApiQuery({
    name: 'language',
    description: 'Language code for localized content (e.g., "en-US", "fr-FR", "uk-UA", "uk-UK")',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiResponse({
    status: 200,
    description: 'Movie videos retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', example: '5c9294240e0a267cd516835f' },
              iso_639_1: { type: 'string', example: 'en' },
              iso_3166_1: { type: 'string', example: 'US' },
              name: { type: 'string', example: 'Trailer' },
              key: { type: 'string', example: 'BdJKm16K6qY' },
              site: { type: 'string', example: 'YouTube' },
              size: { type: 'number', example: 1080 },
              type: { type: 'string', example: 'Trailer' },
              official: { type: 'boolean', example: true },
              published_at: { type: 'string', example: '1999-10-15T00:00:00.000Z' },
            },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Movie not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 404 },
        status_message: { type: 'string', example: 'Movie not found' },
      },
    },
  })
  async getMovieVideos(
    @Param('movie_id') movieId: string,
    @Query('language') language?: string,
  ) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const videos = await this.videosService.getMovieVideos(movieIdNum, language);
    
    if (!videos) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return videos;
  }

  @Get('tv/:tv_id/videos')
  @ApiOperation({
    summary: 'Get TV show videos',
    description: 'Retrieve video content (trailers, teasers, clips) for a specific TV show by its ID.',
  })
  @ApiParam({
    name: 'tv_id',
    description: 'The ID of the TV show',
    required: true,
    type: 'integer',
    example: 1399,
  })
  @ApiQuery({
    name: 'language',
    description: 'Language code for localized content (e.g., "en-US", "fr-FR", "uk-UA", "uk-UK")',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiResponse({
    status: 200,
    description: 'TV show videos retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', example: '5c9294240e0a267cd5168360' },
              iso_639_1: { type: 'string', example: 'en' },
              iso_3166_1: { type: 'string', example: 'US' },
              name: { type: 'string', example: 'Season 1 Trailer' },
              key: { type: 'string', example: 'B5k0lA2z7kY' },
              site: { type: 'string', example: 'YouTube' },
              size: { type: 'number', example: 1080 },
              type: { type: 'string', example: 'Trailer' },
              official: { type: 'boolean', example: true },
              published_at: { type: 'string', example: '2011-04-17T00:00:00.000Z' },
            },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'TV show not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 404 },
        status_message: { type: 'string', example: 'TV show not found' },
      },
    },
  })
  async getTvVideos(
    @Param('tv_id') tvId: string,
    @Query('language') language?: string,
  ) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const videos = await this.videosService.getTvVideos(tvIdNum, language);
    
    if (!videos) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return videos;
  }
}