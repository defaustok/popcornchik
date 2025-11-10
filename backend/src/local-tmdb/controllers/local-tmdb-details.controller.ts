import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbDetailsService } from '../services/local-tmdb-details.service';

@ApiTags('TMDB Local API - Details')
@Controller()
export class LocalTmdbDetailsController {
  constructor(private readonly detailsService: LocalTmdbDetailsService) {}

  @Get('movie/:movie_id')
  @ApiOperation({
    summary: 'Get movie details',
    description: 'Retrieve detailed information about a specific movie by its ID. Supports language localization and additional data appending.',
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
    name: 'append_to_response',
    description: 'Comma-separated list of additional data to include (e.g., "credits,images,videos")',
    required: false,
    type: 'string',
    example: 'credits,images,videos',
  })
  @ApiResponse({
    status: 200,
    description: 'Movie details retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 550 },
        title: { type: 'string', example: 'Fight Club' },
        overview: { type: 'string', example: 'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy...' },
        poster_path: { type: 'string', example: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg' },
        backdrop_path: { type: 'string', example: '/hZkgoQY3d3uIIad1M18AIgrNJT.jpg' },
        release_date: { type: 'string', format: 'date', example: '1999-10-15' },
        vote_average: { type: 'number', example: 8.4 },
        vote_count: { type: 'number', example: 23456 },
        genres: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number' },
              name: { type: 'string' },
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
  async getMovieDetails(
    @Param('movie_id') movieId: string,
    @Query('language') language?: string,
    @Query('append_to_response') appendToResponse?: string,
  ) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    // Use en-US as default language if not specified
    const effectiveLanguage = language || 'en-US';
    const details = await this.detailsService.getMovieDetails(movieIdNum, effectiveLanguage, appendToResponse);
    
    if (!details) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return details;
  }

  @Get('tv/:tv_id')
  @ApiOperation({
    summary: 'Get TV show details',
    description: 'Retrieve detailed information about a specific TV show by its ID. Supports language localization and additional data appending.',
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
    name: 'append_to_response',
    description: 'Comma-separated list of additional data to include (e.g., "credits,images,videos")',
    required: false,
    type: 'string',
    example: 'credits,images,videos',
  })
  @ApiResponse({
    status: 200,
    description: 'TV show details retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1399 },
        name: { type: 'string', example: 'Game of Thrones' },
        overview: { type: 'string', example: 'Seven noble families fight for control of the mythical land of Westeros...' },
        poster_path: { type: 'string', example: '/u3bZgnRh9zalThPHzYTPF8CopbO.jpg' },
        backdrop_path: { type: 'string', example: '/suopoADq0k8MLXrCXVtr6JC4YYM.jpg' },
        first_air_date: { type: 'string', format: 'date', example: '2011-04-17' },
        vote_average: { type: 'number', example: 8.4 },
        vote_count: { type: 'number', example: 12345 },
        genres: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number' },
              name: { type: 'string' },
            },
          },
        },
        number_of_seasons: { type: 'number', example: 8 },
        number_of_episodes: { type: 'number', example: 73 },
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
  async getTvDetails(
    @Param('tv_id') tvId: string,
    @Query('language') language?: string,
    @Query('append_to_response') appendToResponse?: string,
  ) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    // Use en-US as default language if not specified
    const effectiveLanguage = language || 'en-US';
    const details = await this.detailsService.getTvDetails(tvIdNum, effectiveLanguage, appendToResponse);
    
    if (!details) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return details;
  }
}