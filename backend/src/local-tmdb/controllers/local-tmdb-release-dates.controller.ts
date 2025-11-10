import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { LocalTmdbReleaseDatesService } from '../services/local-tmdb-release-dates.service';

@ApiTags('TMDB Local API - Release Dates')
@Controller()
export class LocalTmdbReleaseDatesController {
  constructor(private readonly releaseDatesService: LocalTmdbReleaseDatesService) {}

  @Get('movie/:movie_id/release_dates')
  @ApiOperation({
    summary: 'Get movie release dates',
    description: 'Retrieve release date information for a specific movie by its ID.',
  })
  @ApiParam({
    name: 'movie_id',
    description: 'The ID of the movie',
    required: true,
    type: 'integer',
    example: 550,
  })
  @ApiResponse({
    status: 200,
    description: 'Movie release dates retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 550 },
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              iso_3166_1: { type: 'string', example: 'US' },
              release_dates: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    certification: { type: 'string', example: 'R' },
                    iso_639_1: { type: 'string', example: 'en' },
                    release_date: { type: 'string', format: 'date', example: '1999-10-15' },
                    type: { type: 'number', example: 3 },
                    note: { type: 'string', example: '' },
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
  async getMovieReleaseDates(@Param('movie_id') movieId: string) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const releaseDates = await this.releaseDatesService.getMovieReleaseDates(movieIdNum);
    
    if (!releaseDates) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return releaseDates;
  }

  @Get('tv/:tv_id/release_dates')
  @ApiOperation({
    summary: 'Get TV show release dates',
    description: 'Retrieve release date information for a specific TV show by its ID.',
  })
  @ApiParam({
    name: 'tv_id',
    description: 'The ID of the TV show',
    required: true,
    type: 'integer',
    example: 1399,
  })
  @ApiResponse({
    status: 200,
    description: 'TV show release dates retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1399 },
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              iso_3166_1: { type: 'string', example: 'US' },
              release_dates: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    certification: { type: 'string', example: 'TV-MA' },
                    iso_639_1: { type: 'string', example: 'en' },
                    release_date: { type: 'string', format: 'date', example: '2011-04-17' },
                    type: { type: 'number', example: 4 },
                    note: { type: 'string', example: '' },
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
  async getTvReleaseDates(@Param('tv_id') tvId: string) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const releaseDates = await this.releaseDatesService.getTvReleaseDates(tvIdNum);
    
    if (!releaseDates) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return releaseDates;
  }
}