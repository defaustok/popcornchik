import {
  Controller,
  Get,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbGenreService } from '../services/local-tmdb-genre.service';

@ApiTags('TMDB Local API - Genre')
@Controller('local-tmdb/genre')
export class LocalTmdbGenresController {
  constructor(private readonly genreService: LocalTmdbGenreService) {}

  @Get('movie/list')
  @ApiOperation({ 
    summary: 'Get movie genres',
    description: 'Get the list of official genres for movies.'
  })
  @ApiQuery({ 
    name: 'language', 
    description: 'Language in ISO 639-1 format', 
    required: false, 
    example: 'en-US' 
  })
  @ApiResponse({
    status: 200,
    description: 'Movie genres retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        genres: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 28 },
              name: { type: 'string', example: 'Action' },
            },
          },
        },
      },
    },
  })
  async getMovieGenres(
    @Query('language') language: string = 'en-US',
  ) {
    return this.genreService.getMovieGenres(language);
  }

  @Get('tv/list')
  @ApiOperation({ 
    summary: 'Get TV genres',
    description: 'Get the list of official genres for TV shows.'
  })
  @ApiQuery({ 
    name: 'language', 
    description: 'Language in ISO 639-1 format', 
    required: false, 
    example: 'en-US' 
  })
  @ApiResponse({
    status: 200,
    description: 'TV genres retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        genres: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 10759 },
              name: { type: 'string', example: 'Action & Adventure' },
            },
          },
        },
      },
    },
  })
  async getTvGenres(
    @Query('language') language: string = 'en-US',
  ) {
    return this.genreService.getTvGenres(language);
  }
}