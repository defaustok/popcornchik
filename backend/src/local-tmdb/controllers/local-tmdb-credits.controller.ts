import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbCreditsService } from '../services/local-tmdb-credits.service';


@ApiTags('TMDB Local API - Credits')
@Controller()
export class LocalTmdbCreditsController {
  constructor(private readonly creditsService: LocalTmdbCreditsService) {}

  @Get('movie/:movie_id/credits')
  @ApiOperation({
    summary: 'Get movie credits',
    description: 'Retrieve cast and crew information for a specific movie by its ID.',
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
  @ApiResponse({
    status: 200,
    description: 'Movie credits retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        cast: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 819 },
              name: { type: 'string', example: 'Edward Norton' },
              character: { type: 'string', example: 'The Narrator' },
              order: { type: 'number', example: 0 },
              profile_path: { type: 'string', example: '/5XBzD5Wu2R5uwRkVJxPpLMgw4n.jpg' },
            },
          },
        },
        crew: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 7467 },
              name: { type: 'string', example: 'David Fincher' },
              job: { type: 'string', example: 'Director' },
              department: { type: 'string', example: 'Directing' },
              profile_path: { type: 'string', example: '/81sI3n2z7GL._SY445_.jpg' },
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
  async getMovieCredits(
    @Param('movie_id') movieId: string,
    @Query('language') language?: string,
  ) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const credits = await this.creditsService.getMovieCredits(movieIdNum, language);
    
    if (!credits) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return credits;
  }

  @Get('tv/:tv_id/credits')
  @ApiOperation({
    summary: 'Get TV show credits',
    description: 'Retrieve cast and crew information for a specific TV show by its ID.',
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
  @ApiResponse({
    status: 200,
    description: 'TV show credits retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        cast: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 117642 },
              name: { type: 'string', example: 'Peter Dinklage' },
              character: { type: 'string', example: 'Tyrion Lannister' },
              order: { type: 'number', example: 0 },
              profile_path: { type: 'string', example: '/lVvogxL9kXnL1rJV7ZqT7m6Zd8.jpg' },
            },
          },
        },
        crew: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 66633 },
              name: { type: 'string', example: 'David Benioff' },
              job: { type: 'string', example: 'Writer' },
              department: { type: 'string', example: 'Writing' },
              profile_path: { type: 'string', example: '/8yUoRqN1J5wGY6dU1LO6b2d8Zp.jpg' },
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
  async getTvCredits(
    @Param('tv_id') tvId: string,
    @Query('language') language?: string,
  ) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const credits = await this.creditsService.getTvCredits(tvIdNum, language);
    
    if (!credits) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return credits;
  }
}