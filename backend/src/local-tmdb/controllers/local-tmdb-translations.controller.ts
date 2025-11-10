import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { LocalTmdbTranslationsService } from '../services/local-tmdb-translations.service';

@ApiTags('TMDB Local API - Translations')
@Controller()
export class LocalTmdbTranslationsController {
  constructor(private readonly translationsService: LocalTmdbTranslationsService) {}

  @Get('movie/:movie_id/translations')
  @ApiOperation({
    summary: 'Get movie translations',
    description: 'Retrieve translations for a specific movie by its ID, including titles, overviews, and taglines in different languages.',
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
    description: 'Movie translations retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 550 },
        translations: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              iso_3166_1: { type: 'string', example: 'US' },
              iso_639_1: { type: 'string', example: 'en' },
              name: { type: 'string', example: 'United States' },
              english_name: { type: 'string', example: 'United States' },
              data: {
                type: 'object',
                properties: {
                  title: { type: 'string', example: 'Fight Club' },
                  overview: { type: 'string', example: 'A ticking-time-bomb insomniac...' },
                  homepage: { type: 'string', example: 'http://www.foxmovies.com/movies/fight-club' },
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
  async getMovieTranslations(@Param('movie_id') movieId: string) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const translations = await this.translationsService.getMovieTranslations(movieIdNum);
    
    if (!translations) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return translations;
  }

  @Get('tv/:tv_id/translations')
  @ApiOperation({
    summary: 'Get TV show translations',
    description: 'Retrieve translations for a specific TV show by its ID, including titles, overviews, and taglines in different languages.',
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
    description: 'TV show translations retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1399 },
        translations: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              iso_3166_1: { type: 'string', example: 'US' },
              iso_639_1: { type: 'string', example: 'en' },
              name: { type: 'string', example: 'United States' },
              english_name: { type: 'string', example: 'United States' },
              data: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Game of Thrones' },
                  overview: { type: 'string', example: 'Seven noble families fight for control...' },
                  homepage: { type: 'string', example: 'http://www.hbo.com/game-of-thrones' },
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
  async getTvTranslations(@Param('tv_id') tvId: string) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const translations = await this.translationsService.getTvTranslations(tvIdNum);
    
    if (!translations) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return translations;
  }
}