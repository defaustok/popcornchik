import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbAlternativeTitlesService } from '../services/local-tmdb-alternative-titles.service';

@ApiTags('TMDB Local API - Alternative Titles')
@Controller()
export class LocalTmdbAlternativeTitlesController {
  constructor(private readonly alternativeTitlesService: LocalTmdbAlternativeTitlesService) {}

  @Get('movie/:movie_id/alternative_titles')
  @ApiOperation({
    summary: 'Get movie alternative titles',
    description: 'Retrieve alternative titles for a specific movie by its ID, optionally filtered by country.',
  })
  @ApiParam({
    name: 'movie_id',
    description: 'The ID of the movie',
    required: true,
    type: 'integer',
    example: 550,
  })
  @ApiQuery({
    name: 'country',
    description: 'ISO 3166-1 country code to filter titles (e.g., "US", "GB", "FR")',
    required: false,
    type: 'string',
    example: 'US',
  })
  @ApiResponse({
    status: 200,
    description: 'Movie alternative titles retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 550 },
        titles: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              iso_3166_1: { type: 'string', example: 'US' },
              title: { type: 'string', example: 'Fight Club' },
              type: { type: 'string', example: '' },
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
  async getMovieAlternativeTitles(
    @Param('movie_id') movieId: string,
    @Query('country') country?: string,
  ) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const titles = await this.alternativeTitlesService.getMovieAlternativeTitles(movieIdNum, country);
    
    if (!titles) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return titles;
  }

  @Get('tv/:tv_id/alternative_titles')
  @ApiOperation({
    summary: 'Get TV show alternative titles',
    description: 'Retrieve alternative titles for a specific TV show by its ID, optionally filtered by country.',
  })
  @ApiParam({
    name: 'tv_id',
    description: 'The ID of the TV show',
    required: true,
    type: 'integer',
    example: 1399,
  })
  @ApiQuery({
    name: 'country',
    description: 'ISO 3166-1 country code to filter titles (e.g., "US", "GB", "FR")',
    required: false,
    type: 'string',
    example: 'US',
  })
  @ApiResponse({
    status: 200,
    description: 'TV show alternative titles retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1399 },
        titles: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              iso_3166_1: { type: 'string', example: 'US' },
              title: { type: 'string', example: 'Game of Thrones' },
              type: { type: 'string', example: '' },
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
  async getTvAlternativeTitles(
    @Param('tv_id') tvId: string,
    @Query('country') country?: string,
  ) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const titles = await this.alternativeTitlesService.getTvAlternativeTitles(tvIdNum, country);
    
    if (!titles) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return titles;
  }
}