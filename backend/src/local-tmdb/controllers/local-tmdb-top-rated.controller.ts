import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbTopRatedService } from '../services/local-tmdb-top-rated.service';

@ApiTags('TMDB Local API - Movies')
@Controller()
export class LocalTmdbTopRatedController {
  constructor(private readonly topRatedService: LocalTmdbTopRatedService) {}

  @Get('movie/top_rated')
  @ApiOperation({
    summary: 'Top Rated Movies',
    description: 'Get a list of movies ordered by rating.',
  })
  @ApiQuery({
    name: 'language',
    description: 'Language code for localized content (e.g., en-US, fr-FR)',
    required: false,
    type: 'string',
    example: 'en-US',
  })
  @ApiQuery({
    name: 'page',
    description: 'Page number for pagination (minimum: 1)',
    required: false,
    type: 'integer',
    example: 1,
  })
  @ApiQuery({
    name: 'region',
    description: 'ISO-3166-1 code for regional filtering',
    required: false,
    type: 'string',
    example: 'US',
  })
  @ApiResponse({
    status: 200,
    description: 'Top rated movies retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        page: { type: 'number', example: 1 },
        results: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              adult: { type: 'boolean', example: false },
              backdrop_path: { type: 'string', nullable: true, example: '/example.jpg' },
              genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
              id: { type: 'number', example: 550 },
              original_language: { type: 'string', example: 'en' },
              original_title: { type: 'string', example: 'Fight Club' },
              overview: { type: 'string', example: 'An insomniac office worker...' },
              popularity: { type: 'number', example: 42.5 },
              poster_path: { type: 'string', nullable: true, example: '/example.jpg' },
              release_date: { type: 'string', example: '1999-10-15' },
              title: { type: 'string', example: 'Fight Club' },
              video: { type: 'boolean', example: false },
              vote_average: { type: 'number', example: 8.4 },
              vote_count: { type: 'number', example: 23456 },
            },
          },
        },
        total_pages: { type: 'number', example: 500 },
        total_results: { type: 'number', example: 10000 },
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
  async getTopRatedMovies(
    @Query('language') language?: string,
    @Query('page') page?: string,
    @Query('region') region?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    if (isNaN(pageNum) || pageNum < 1) {
      return { status_code: 400, status_message: 'Invalid page parameter' };
    }

    return await this.topRatedService.getTopRatedMovies(pageNum, language, region);
  }
}