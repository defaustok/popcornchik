import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam } from '@nestjs/swagger';
import { LocalTmdbTvService } from '../services/local-tmdb-tv.service';

@ApiTags('Local TMDB TV')
@Controller()
export class LocalTmdbTvController {
  constructor(private readonly tvService: LocalTmdbTvService) {}

  @Get('tv/popular')
  @ApiOperation({ summary: 'Popular TV shows', description: 'Get popular TV shows ordered by popularity.' })
  @ApiResponse({ status: 200, description: 'Popular TV shows retrieved successfully' })
  async getPopularTvShows(
    @Query('page') page?: string,
    @Query('language') language?: string,
    @Query('region') region?: string,
  ) {
    const pageNum = Math.max(1, Number(page) || 1);
    return this.tvService.getPopularTvShows(pageNum, language, region);
  }

  @Get('tv/top_rated')
  @ApiOperation({ summary: 'Top-rated TV shows', description: 'Get top-rated TV shows ordered by vote average.' })
  @ApiResponse({ status: 200, description: 'Top-rated TV shows retrieved successfully' })
  async getTopRatedTvShows(
    @Query('page') page?: string,
    @Query('language') language?: string,
    @Query('region') region?: string,
  ) {
    const pageNum = Math.max(1, Number(page) || 1);
    return this.tvService.getTopRatedTvShows(pageNum, language, region);
  }

  @Get('trending/tv/:time_window')
  @ApiOperation({
    summary: 'Trending TV Shows',
    description: 'Get the trending TV shows on TMDB.',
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
    description: 'Trending TV shows retrieved successfully',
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
              genre_ids: { type: 'array', items: { type: 'number' }, example: [18, 80] },
              id: { type: 'number', example: 1396 },
              original_language: { type: 'string', example: 'en' },
              original_name: { type: 'string', example: 'Breaking Bad' },
              overview: { type: 'string', example: 'When Walter White...' },
              popularity: { type: 'number', example: 45.2 },
              poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
              first_air_date: { type: 'string', example: '2008-01-20' },
              name: { type: 'string', example: 'Breaking Bad' },
              origin_country: { type: 'array', items: { type: 'string' }, example: ['US'] },
              vote_average: { type: 'number', example: 9.5 },
              vote_count: { type: 'number', example: 12345 },
              media_type: { type: 'string', example: 'tv' },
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
  async getTrendingTvShows(
    @Param('time_window') timeWindow: string,
    @Query('page') page?: string,
    @Query('language') language?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    // Validate time_window parameter
    if (timeWindow !== 'day' && timeWindow !== 'week') {
      return { status_code: 400, status_message: 'Invalid time_window parameter. Must be "day" or "week"' };
    }

    return await this.tvService.getTrendingTvShows(timeWindow, pageNum, language);
  }
}