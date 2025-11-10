import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbTrendingService } from '../services/local-tmdb-trending.service';

@ApiTags('TMDB Local API - Trending')
@Controller()
export class LocalTmdbTrendingController {
  constructor(private readonly trendingService: LocalTmdbTrendingService) {}

  @Get('trending/movie/:time_window')
  @ApiOperation({
    summary: 'Trending Movies',
    description: 'Get the trending movies on TMDB.',
  })
  @ApiParam({
    name: 'time_window',
    description: 'Time window for trending (day or week)',
    required: true,
    type: 'string',
    example: 'day',
    enum: ['day', 'week'],
  })
  @ApiQuery({
    name: 'language',
    description: 'Language code for localized content (e.g., en-US, fr-FR)',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiResponse({
    status: 200,
    description: 'Trending movies retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        page: { type: 'number', example: 1 },
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              adult: { type: 'boolean', example: false },
              backdrop_path: { type: 'string', nullable: true, example: '/example.jpg' },
              genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
              id: { type: 'number', example: 550 },
              original_language: { type: 'string', example: 'en' },
              original_title: { type: 'string', example: 'Fight Club' },
              overview: { type: 'string', example: 'An insomniac office worker...' },
              popularity: { type: 'number', example: 42.5 },
              poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
              release_date: { type: 'string', example: '1999-10-15' },
              title: { type: 'string', example: 'Fight Club' },
              video: { type: 'boolean', example: false },
              vote_average: { type: 'number', example: 8.4 },
              vote_count: { type: 'number', example: 23456 },
              media_type: { type: 'string', example: 'movie' },
            },
          },
        },
        total_pages: { type: 'number', example: 500 },
        total_results: { type: 'number', example: 10000 },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid page parameter',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 400 },
        status_message: { type: 'string', example: 'Invalid page parameter' },
      },
    },
  })
  async getTrendingMovies(
    @Param('time_window') timeWindow: string,
    @Query('language') language?: string,
    @Query('page') page?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    // Validate time_window parameter
    if (timeWindow !== 'day' && timeWindow !== 'week') {
      return { status_code: 400, status_message: 'Invalid time_window parameter. Must be "day" or "week"' };
    }

    return await this.trendingService.getTrendingMovies(timeWindow, pageNum, language);
  }
}