import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbRecommendationsService } from '../services/local-tmdb-recommendations.service';

@ApiTags('TMDB Local API - Recommendations')
@Controller()
export class LocalTmdbRecommendationsController {
  constructor(private readonly recommendationsService: LocalTmdbRecommendationsService) {}

  @Get('movie/:movie_id/recommendations')
  @ApiOperation({
    summary: 'Get movie recommendations',
    description: 'Retrieve movie recommendations based on a specific movie by its ID, with pagination and language support.',
  })
  @ApiParam({
    name: 'movie_id',
    description: 'The ID of the movie',
    required: true,
    type: 'integer',
    example: 550,
  })
  @ApiQuery({
    name: 'page',
    description: 'Page number for pagination (minimum: 1)',
    required: false,
    type: 'integer',
    example: 1,
  })
  @ApiQuery({
    name: 'language',
    description: 'ISO 639-1 language code (e.g., "en-US", "fr-FR")',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiResponse({
    status: 200,
    description: 'Movie recommendations retrieved successfully',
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
              id: { type: 'number', example: 64688 },
              original_language: { type: 'string', example: 'en' },
              original_title: { type: 'string', example: 'The Game' },
              overview: { type: 'string', example: 'In honor of his birthday...' },
              popularity: { type: 'number', example: 42.5 },
              poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
              release_date: { type: 'string', example: '1997-09-12' },
              title: { type: 'string', example: 'The Game' },
              video: { type: 'boolean', example: false },
              vote_average: { type: 'number', example: 7.6 },
              vote_count: { type: 'number', example: 23456 },
            },
          },
        },
        total_pages: { type: 'number', example: 10 },
        total_results: { type: 'number', example: 200 },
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
  async getMovieRecommendations(
    @Param('movie_id') movieId: string,
    @Query('page') page?: string,
    @Query('language') language?: string,
  ) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const recommendations = await this.recommendationsService.getMovieRecommendations(
      movieIdNum,
      pageNum,
      language,
    );
    
    if (!recommendations) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return recommendations;
  }

  @Get('tv/:tv_id/recommendations')
  @ApiOperation({
    summary: 'Get TV show recommendations',
    description: 'Retrieve TV show recommendations based on a specific TV show by its ID, with pagination and language support.',
  })
  @ApiParam({
    name: 'tv_id',
    description: 'The ID of the TV show',
    required: true,
    type: 'integer',
    example: 1399,
  })
  @ApiQuery({
    name: 'page',
    description: 'Page number for pagination (minimum: 1)',
    required: false,
    type: 'integer',
    example: 1,
  })
  @ApiQuery({
    name: 'language',
    description: 'ISO 639-1 language code (e.g., "en-US", "fr-FR")',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiResponse({
    status: 200,
    description: 'TV show recommendations retrieved successfully',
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
              id: { type: 'number', example: 1396 },
              origin_country: { type: 'array', items: { type: 'string' }, example: ['US'] },
              original_language: { type: 'string', example: 'en' },
              original_name: { type: 'string', example: 'Breaking Bad' },
              overview: { type: 'string', example: 'When Walter White...' },
              popularity: { type: 'number', example: 42.5 },
              poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
              first_air_date: { type: 'string', example: '2008-01-20' },
              name: { type: 'string', example: 'Breaking Bad' },
              vote_average: { type: 'number', example: 9.3 },
              vote_count: { type: 'number', example: 23456 },
            },
          },
        },
        total_pages: { type: 'number', example: 10 },
        total_results: { type: 'number', example: 200 },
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
  async getTvRecommendations(
    @Param('tv_id') tvId: string,
    @Query('page') page?: string,
    @Query('language') language?: string,
  ) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const recommendations = await this.recommendationsService.getTvRecommendations(
      tvIdNum,
      pageNum,
      language,
    );
    
    if (!recommendations) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return recommendations;
  }
}