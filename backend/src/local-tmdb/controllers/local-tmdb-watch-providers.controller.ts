import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { LocalTmdbWatchProvidersService } from '../services/local-tmdb-watch-providers.service';

@ApiTags('TMDB Local API - Watch Providers')
@Controller()
export class LocalTmdbWatchProvidersController {
  constructor(private readonly watchProvidersService: LocalTmdbWatchProvidersService) {}

  @Get('movie/:movie_id/watch/providers')
  @ApiOperation({
    summary: 'Get movie watch providers',
    description: 'Retrieve available watch providers (streaming services) for a specific movie by its ID.',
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
    description: 'Movie watch providers retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 550 },
        results: {
          type: 'object',
          additionalProperties: {
            type: 'object',
            properties: {
              link: { type: 'string', example: 'https://example.com/movie/550' },
              flatrate: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    display_priority: { type: 'number', example: 8 },
                    logo_path: { type: 'string', example: '/example.png' },
                    provider_id: { type: 'number', example: 8 },
                    provider_name: { type: 'string', example: 'Netflix' },
                  },
                },
              },
              rent: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    display_priority: { type: 'number', example: 2 },
                    logo_path: { type: 'string', example: '/example.png' },
                    provider_id: { type: 'number', example: 2 },
                    provider_name: { type: 'string', example: 'Apple TV' },
                  },
                },
              },
              buy: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    display_priority: { type: 'number', example: 2 },
                    logo_path: { type: 'string', example: '/example.png' },
                    provider_id: { type: 'number', example: 2 },
                    provider_name: { type: 'string', example: 'Apple TV' },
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
  async getMovieWatchProviders(@Param('movie_id') movieId: string) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const watchProviders = await this.watchProvidersService.getMovieWatchProviders(movieIdNum);
    
    if (!watchProviders) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return watchProviders;
  }

  @Get('tv/:tv_id/watch/providers')
  @ApiOperation({
    summary: 'Get TV show watch providers',
    description: 'Retrieve available watch providers (streaming services) for a specific TV show by its ID.',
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
    description: 'TV show watch providers retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1399 },
        results: {
          type: 'object',
          additionalProperties: {
            type: 'object',
            properties: {
              link: { type: 'string', example: 'https://example.com/tv/1399' },
              flatrate: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    display_priority: { type: 'number', example: 8 },
                    logo_path: { type: 'string', example: '/example.png' },
                    provider_id: { type: 'number', example: 8 },
                    provider_name: { type: 'string', example: 'HBO Max' },
                  },
                },
              },
              rent: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    display_priority: { type: 'number', example: 2 },
                    logo_path: { type: 'string', example: '/example.png' },
                    provider_id: { type: 'number', example: 2 },
                    provider_name: { type: 'string', example: 'Apple TV' },
                  },
                },
              },
              buy: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    display_priority: { type: 'number', example: 2 },
                    logo_path: { type: 'string', example: '/example.png' },
                    provider_id: { type: 'number', example: 2 },
                    provider_name: { type: 'string', example: 'Apple TV' },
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
  async getTvWatchProviders(@Param('tv_id') tvId: string) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const watchProviders = await this.watchProvidersService.getTvWatchProviders(tvIdNum);
    
    if (!watchProviders) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return watchProviders;
  }
}