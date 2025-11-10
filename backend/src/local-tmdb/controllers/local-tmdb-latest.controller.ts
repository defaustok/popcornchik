import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbLatestService } from '../services/local-tmdb-latest.service';

@ApiTags('TMDB Local API - Latest')
@Controller()
export class LocalTmdbLatestController {
  constructor(private readonly latestService: LocalTmdbLatestService) {}

  @Get('movie/latest')
  @ApiOperation({
    summary: 'Get latest movie',
    description: 'Retrieve the most recently added movie to the database.',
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
    description: 'Latest movie retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        adult: { type: 'boolean', example: false },
        backdrop_path: { type: 'string', nullable: true, example: '/example.jpg' },
        belongs_to_collection: { type: 'object', nullable: true },
        budget: { type: 'number', example: 63000000 },
        genres: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 18 },
              name: { type: 'string', example: 'Drama' },
            },
          },
        },
        homepage: { type: 'string', nullable: true, example: 'https://example.com' },
        id: { type: 'number', example: 550 },
        imdb_id: { type: 'string', nullable: true, example: 'tt0137523' },
        original_language: { type: 'string', example: 'en' },
        original_title: { type: 'string', example: 'Fight Club' },
        overview: { type: 'string', example: 'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.' },
        popularity: { type: 'number', example: 42.234 },
        poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
        production_companies: { type: 'array', items: { type: 'object' } },
        production_countries: { type: 'array', items: { type: 'object' } },
        release_date: { type: 'string', example: '1999-10-15' },
        revenue: { type: 'number', example: 100853753 },
        runtime: { type: 'number', example: 139 },
        spoken_languages: { type: 'array', items: { type: 'object' } },
        status: { type: 'string', example: 'Released' },
        tagline: { type: 'string', example: 'How much can you know about yourself if you\'ve never been in a fight?' },
        title: { type: 'string', example: 'Fight Club' },
        video: { type: 'boolean', example: false },
        vote_average: { type: 'number', example: 8.4 },
        vote_count: { type: 'number', example: 23409 },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'No movies found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 404 },
        status_message: { type: 'string', example: 'No movies found' },
      },
    },
  })
  async getLatestMovie(@Query('language') language?: string) {
    const latestMovie = await this.latestService.getLatestMovie(language);
    
    if (!latestMovie) {
      return { status_code: 404, status_message: 'No movies found' };
    }

    return latestMovie;
  }

  @Get('tv/latest')
  @ApiOperation({
    summary: 'Get latest TV show',
    description: 'Retrieve the most recently added TV show to the database.',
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
    description: 'Latest TV show retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        adult: { type: 'boolean', example: false },
        backdrop_path: { type: 'string', nullable: true, example: '/example.jpg' },
        created_by: { type: 'array', items: { type: 'object' } },
        episode_run_time: { type: 'array', items: { type: 'number' } },
        first_air_date: { type: 'string', example: '2011-04-17' },
        genres: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 18 },
              name: { type: 'string', example: 'Drama' },
            },
          },
        },
        homepage: { type: 'string', nullable: true, example: 'https://example.com' },
        id: { type: 'number', example: 1399 },
        in_production: { type: 'boolean', example: false },
        languages: { type: 'array', items: { type: 'string' } },
        last_air_date: { type: 'string', example: '2019-05-19' },
        last_episode_to_air: { type: 'object', nullable: true },
        name: { type: 'string', example: 'Game of Thrones' },
        next_episode_to_air: { type: 'object', nullable: true },
        networks: { type: 'array', items: { type: 'object' } },
        number_of_episodes: { type: 'number', example: 73 },
        number_of_seasons: { type: 'number', example: 8 },
        origin_country: { type: 'array', items: { type: 'string' } },
        original_language: { type: 'string', example: 'en' },
        original_name: { type: 'string', example: 'Game of Thrones' },
        overview: { type: 'string', example: 'Seven noble families fight for control of the mythical land of Westeros.' },
        popularity: { type: 'number', example: 85.234 },
        poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
        production_companies: { type: 'array', items: { type: 'object' } },
        production_countries: { type: 'array', items: { type: 'object' } },
        seasons: { type: 'array', items: { type: 'object' } },
        spoken_languages: { type: 'array', items: { type: 'object' } },
        status: { type: 'string', example: 'Ended' },
        tagline: { type: 'string', example: 'Winter is Coming' },
        type: { type: 'string', example: 'Scripted' },
        vote_average: { type: 'number', example: 9.3 },
        vote_count: { type: 'number', example: 12345 },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'No TV shows found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 404 },
        status_message: { type: 'string', example: 'No TV shows found' },
      },
    },
  })
  async getLatestTvShow(@Query('language') language?: string) {
    const latestTvShow = await this.latestService.getLatestTvShow(language);
    
    if (!latestTvShow) {
      return { status_code: 404, status_message: 'No TV shows found' };
    }

    return latestTvShow;
  }
}