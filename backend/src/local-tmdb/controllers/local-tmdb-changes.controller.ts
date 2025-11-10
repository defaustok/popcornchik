import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbChangesService } from '../services/local-tmdb-changes.service';

@ApiTags('TMDB Local API - Changes')
@Controller()
export class LocalTmdbChangesController {
  constructor(private readonly changesService: LocalTmdbChangesService) {}

  @Get('movie/:movie_id/changes')
  @ApiOperation({
    summary: 'Get movie changes',
    description: 'Retrieve a list of changes for a specific movie by its ID. Supports date range filtering.',
  })
  @ApiParam({
    name: 'movie_id',
    description: 'The ID of the movie',
    required: true,
    type: 'integer',
    example: 550,
  })
  @ApiQuery({
    name: 'start_date',
    description: 'Start date for filtering changes (format: YYYY-MM-DD)',
    required: false,
    type: 'string',
    example: '2023-01-01',
  })
  @ApiQuery({
    name: 'end_date',
    description: 'End date for filtering changes (format: YYYY-MM-DD)',
    required: false,
    type: 'string',
    example: '2023-12-31',
  })
  @ApiResponse({
    status: 200,
    description: 'Movie changes retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        changes: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              key: { type: 'string', example: 'cast' },
              items: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string', example: '5f5c3b7d1c8f1a003e8b4567' },
                    action: { type: 'string', example: 'added' },
                    time: { type: 'string', example: '2023-01-15T10:30:00Z' },
                    value: { type: 'object', additionalProperties: true },
                  },
                },
              },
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
  async getMovieChanges(
    @Param('movie_id') movieId: string,
    @Query('start_date') startDate?: string,
    @Query('end_date') endDate?: string,
  ) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const changes = await this.changesService.getMovieChanges(movieIdNum, startDate, endDate);
    
    if (!changes) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return changes;
  }

  @Get('tv/:tv_id/changes')
  @ApiOperation({
    summary: 'Get TV show changes',
    description: 'Retrieve a list of changes for a specific TV show by its ID. Supports date range filtering.',
  })
  @ApiParam({
    name: 'tv_id',
    description: 'The ID of the TV show',
    required: true,
    type: 'integer',
    example: 1399,
  })
  @ApiQuery({
    name: 'start_date',
    description: 'Start date for filtering changes (format: YYYY-MM-DD)',
    required: false,
    type: 'string',
    example: '2023-01-01',
  })
  @ApiQuery({
    name: 'end_date',
    description: 'End date for filtering changes (format: YYYY-MM-DD)',
    required: false,
    type: 'string',
    example: '2023-12-31',
  })
  @ApiResponse({
    status: 200,
    description: 'TV show changes retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        changes: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              key: { type: 'string', example: 'cast' },
              items: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string', example: '5f5c3b7d1c8f1a003e8b4567' },
                    action: { type: 'string', example: 'added' },
                    time: { type: 'string', example: '2023-01-15T10:30:00Z' },
                    value: { type: 'object', additionalProperties: true },
                  },
                },
              },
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
  async getTvChanges(
    @Param('tv_id') tvId: string,
    @Query('start_date') startDate?: string,
    @Query('end_date') endDate?: string,
  ) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const changes = await this.changesService.getTvChanges(tvIdNum, startDate, endDate);
    
    if (!changes) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return changes;
  }
}