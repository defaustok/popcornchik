import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbReviewsService } from '../services/local-tmdb-reviews.service';

@ApiTags('TMDB Local API - Reviews')
@Controller()
export class LocalTmdbReviewsController {
  constructor(private readonly reviewsService: LocalTmdbReviewsService) {}

  @Get('movie/:movie_id/reviews')
  @ApiOperation({
    summary: 'Get movie reviews',
    description: 'Retrieve user reviews for a specific movie by its ID with pagination support.',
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
    description: 'Language code for localized content (e.g., "en-US", "fr-FR")',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiQuery({
    name: 'page',
    description: 'Page number for pagination (minimum: 1)',
    required: false,
    type: 'integer',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Movie reviews retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        page: { type: 'number', example: 1 },
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', example: '5c9294240e0a267cd516835f' },
              author: { type: 'string', example: 'John Doe' },
              author_details: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'John Doe' },
                  username: { type: 'string', example: 'johndoe' },
                  avatar_path: { type: 'string', example: '/avatar.jpg' },
                  rating: { type: 'number', example: 8.5 },
                },
              },
              content: { type: 'string', example: 'Great movie with excellent acting...' },
              created_at: { type: 'string', example: '2023-01-15T00:00:00.000Z' },
              updated_at: { type: 'string', example: '2023-01-15T00:00:00.000Z' },
              url: { type: 'string', example: 'https://example.com/review/123' },
            },
          },
        },
        total_pages: { type: 'number', example: 5 },
        total_results: { type: 'number', example: 98 },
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
  async getMovieReviews(
    @Param('movie_id') movieId: string,
    @Query('language') language?: string,
    @Query('page') page?: string,
  ) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const reviews = await this.reviewsService.getMovieReviews(movieIdNum, language, pageNum);
    
    if (!reviews) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return reviews;
  }

  @Get('tv/:tv_id/reviews')
  @ApiOperation({
    summary: 'Get TV show reviews',
    description: 'Retrieve user reviews for a specific TV show by its ID with pagination support.',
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
    description: 'Language code for localized content (e.g., "en-US", "fr-FR")',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiQuery({
    name: 'page',
    description: 'Page number for pagination (minimum: 1)',
    required: false,
    type: 'integer',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'TV show reviews retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        page: { type: 'number', example: 1 },
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', example: '5c9294240e0a267cd5168360' },
              author: { type: 'string', example: 'Jane Smith' },
              author_details: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Jane Smith' },
                  username: { type: 'string', example: 'janesmith' },
                  avatar_path: { type: 'string', example: '/avatar2.jpg' },
                  rating: { type: 'number', example: 9.0 },
                },
              },
              content: { type: 'string', example: 'Amazing series with incredible character development...' },
              created_at: { type: 'string', example: '2023-02-20T00:00:00.000Z' },
              updated_at: { type: 'string', example: '2023-02-20T00:00:00.000Z' },
              url: { type: 'string', example: 'https://example.com/review/456' },
            },
          },
        },
        total_pages: { type: 'number', example: 8 },
        total_results: { type: 'number', example: 156 },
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
  async getTvReviews(
    @Param('tv_id') tvId: string,
    @Query('language') language?: string,
    @Query('page') page?: string,
  ) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    const reviews = await this.reviewsService.getTvReviews(tvIdNum, language, pageNum);
    
    if (!reviews) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return reviews;
  }
}