import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { LocalTmdbExternalIdsService } from '../services/local-tmdb-external-ids.service';

@ApiTags('TMDB Local API - External IDs')
@Controller()
export class LocalTmdbExternalIdsController {
  constructor(private readonly externalIdsService: LocalTmdbExternalIdsService) {}

  @Get('movie/:movie_id/external_ids')
  @ApiOperation({
    summary: 'Get movie external IDs',
    description: 'Retrieve external IDs for a specific movie by its ID from various external sources like IMDb, Facebook, Instagram, and Twitter.',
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
    description: 'Movie external IDs retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 550 },
        imdb_id: { type: 'string', example: 'tt0137523' },
        facebook_id: { type: 'string', example: 'FightClub' },
        instagram_id: { type: 'string', example: 'fightclub' },
        twitter_id: { type: 'string', example: 'fightclub' },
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
  async getMovieExternalIds(@Param('movie_id') movieId: string) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const externalIds = await this.externalIdsService.getMovieExternalIds(movieIdNum);
    
    if (!externalIds) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return externalIds;
  }

  @Get('tv/:tv_id/external_ids')
  @ApiOperation({
    summary: 'Get TV show external IDs',
    description: 'Retrieve external IDs for a specific TV show by its ID from various external sources like IMDb, Facebook, Instagram, and Twitter.',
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
    description: 'TV show external IDs retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1399 },
        imdb_id: { type: 'string', example: 'tt0944947' },
        facebook_id: { type: 'string', example: 'GameOfThrones' },
        instagram_id: { type: 'string', example: 'gameofthrones' },
        twitter_id: { type: 'string', example: 'GameOfThrones' },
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
  async getTvExternalIds(@Param('tv_id') tvId: string) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const externalIds = await this.externalIdsService.getTvExternalIds(tvIdNum);
    
    if (!externalIds) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return externalIds;
  }
}