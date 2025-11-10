import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { LocalTmdbKeywordsService } from '../services/local-tmdb-keywords.service';

@ApiTags('TMDB Local API - Keywords')
@Controller()
export class LocalTmdbKeywordsController {
  constructor(private readonly keywordsService: LocalTmdbKeywordsService) {}

  @Get('movie/:movie_id/keywords')
  @ApiOperation({
    summary: 'Get movie keywords',
    description: 'Retrieve keywords associated with a specific movie by its ID.',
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
    description: 'Movie keywords retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 550 },
        keywords: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 180547 },
              name: { type: 'string', example: 'support group' },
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
  async getMovieKeywords(@Param('movie_id') movieId: string) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const keywords = await this.keywordsService.getMovieKeywords(movieIdNum);
    
    if (!keywords) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return keywords;
  }

  @Get('tv/:tv_id/keywords')
  @ApiOperation({
    summary: 'Get TV show keywords',
    description: 'Retrieve keywords associated with a specific TV show by its ID.',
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
    description: 'TV show keywords retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1399 },
        keywords: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 109051 },
              name: { type: 'string', example: 'based on novel or book' },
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
  async getTvKeywords(@Param('tv_id') tvId: string) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const keywords = await this.keywordsService.getTvKeywords(tvIdNum);
    
    if (!keywords) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return keywords;
  }
}