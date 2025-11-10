import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbListsService } from '../services/local-tmdb-lists.service';

@ApiTags('TMDB Local API - Lists')
@Controller()
export class LocalTmdbListsController {
  constructor(private readonly listsService: LocalTmdbListsService) {}

  @Get('movie/:movie_id/lists')
  @ApiOperation({
    summary: 'Get movie lists',
    description: 'Retrieve lists that contain a specific movie by its ID. Supports pagination and language filtering.',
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
    description: 'Language code for localized content (e.g., en-US, fr-FR)',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiResponse({
    status: 200,
    description: 'Movie lists retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 550 },
        page: { type: 'number', example: 1 },
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              description: { type: 'string', example: 'Great movies to watch' },
              favorite_count: { type: 'number', example: 42 },
              id: { type: 'number', example: 12345 },
              item_count: { type: 'number', example: 15 },
              iso_639_1: { type: 'string', example: 'en' },
              list_type: { type: 'string', example: 'movie' },
              name: { type: 'string', example: 'Must Watch Movies' },
              poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
            },
          },
        },
        total_pages: { type: 'number', example: 1 },
        total_results: { type: 'number', example: 5 },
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
  async getMovieLists(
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

    const lists = await this.listsService.getMovieLists(movieIdNum, pageNum, language);
    
    if (!lists) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return lists;
  }

  @Get('tv/:tv_id/lists')
  @ApiOperation({
    summary: 'Get TV show lists',
    description: 'Retrieve lists that contain a specific TV show by its ID. Supports pagination and language filtering.',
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
    description: 'Language code for localized content (e.g., en-US, fr-FR)',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiResponse({
    status: 200,
    description: 'TV show lists retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1399 },
        page: { type: 'number', example: 1 },
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              description: { type: 'string', example: 'Great TV shows to watch' },
              favorite_count: { type: 'number', example: 42 },
              id: { type: 'number', example: 12345 },
              item_count: { type: 'number', example: 15 },
              iso_639_1: { type: 'string', example: 'en' },
              list_type: { type: 'string', example: 'tv' },
              name: { type: 'string', example: 'Must Watch TV Shows' },
              poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
            },
          },
        },
        total_pages: { type: 'number', example: 1 },
        total_results: { type: 'number', example: 5 },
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
  async getTvLists(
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

    const lists = await this.listsService.getTvLists(tvIdNum, pageNum, language);
    
    if (!lists) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return lists;
  }
}