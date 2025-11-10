import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbImagesService } from '../services/local-tmdb-images.service';

@ApiTags('TMDB Local API - Images')
@Controller()
export class LocalTmdbImagesController {
  constructor(private readonly imagesService: LocalTmdbImagesService) {}

  @Get('movie/:movie_id/images')
  @ApiOperation({
    summary: 'Get movie images',
    description: 'Retrieve images (posters, backdrops, logos) for a specific movie by its ID.',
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
    name: 'include_image_language',
    description: 'Comma-separated list of ISO 639-1 language codes to include (e.g., "en,fr,es")',
    required: false,
    type: 'string',
    example: 'en,fr',
  })
  @ApiResponse({
    status: 200,
    description: 'Movie images retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        backdrops: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              aspect_ratio: { type: 'number', example: 1.778 },
              file_path: { type: 'string', example: '/8uO0gUM8aNqXLs1Bbh2IqlfA8yA.jpg' },
              height: { type: 'number', example: 1080 },
              width: { type: 'number', example: 1920 },
              iso_639_1: { type: 'string', example: 'en' },
              vote_average: { type: 'number', example: 5.8 },
              vote_count: { type: 'number', example: 12 },
            },
          },
        },
        posters: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              aspect_ratio: { type: 'number', example: 0.667 },
              file_path: { type: 'string', example: '/pB8BM7pdSp6B6Ih7H8yxB0dGG4b.jpg' },
              height: { type: 'number', example: 1500 },
              width: { type: 'number', example: 1000 },
              iso_639_1: { type: 'string', example: 'en' },
              vote_average: { type: 'number', example: 6.2 },
              vote_count: { type: 'number', example: 45 },
            },
          },
        },
        logos: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              aspect_ratio: { type: 'number', example: 3.2 },
              file_path: { type: 'string', example: '/8uO0gUM8aNqXLs1Bbh2IqlfA8yA.png' },
              height: { type: 'number', example: 200 },
              width: { type: 'number', example: 640 },
              iso_639_1: { type: 'string', example: 'en' },
              vote_average: { type: 'number', example: 5.5 },
              vote_count: { type: 'number', example: 8 },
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
  async getMovieImages(
    @Param('movie_id') movieId: string,
    @Query('language') language?: string,
    @Query('include_image_language') includeImageLanguage?: string,
  ) {
    const movieIdNum = parseInt(movieId, 10);
    if (isNaN(movieIdNum)) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    const images = await this.imagesService.getMovieImages(movieIdNum, language, includeImageLanguage);
    
    if (!images) {
      return { status_code: 404, status_message: 'Movie not found' };
    }

    return images;
  }

  @Get('tv/:tv_id/images')
  @ApiOperation({
    summary: 'Get TV show images',
    description: 'Retrieve images (posters, backdrops, logos) for a specific TV show by its ID.',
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
    name: 'include_image_language',
    description: 'Comma-separated list of ISO 639-1 language codes to include (e.g., "en,fr,es")',
    required: false,
    type: 'string',
    example: 'en,fr',
  })
  @ApiResponse({
    status: 200,
    description: 'TV show images retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        backdrops: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              aspect_ratio: { type: 'number', example: 1.778 },
              file_path: { type: 'string', example: '/9O7gL5TRlN5N4k2F6lY9hN2Z7kL.jpg' },
              height: { type: 'number', example: 1080 },
              width: { type: 'number', example: 1920 },
              iso_639_1: { type: 'string', example: 'en' },
              vote_average: { type: 'number', example: 6.1 },
              vote_count: { type: 'number', example: 18 },
            },
          },
        },
        posters: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              aspect_ratio: { type: 'number', example: 0.667 },
              file_path: { type: 'string', example: '/u3bZgnRh9zZGlIPHYhI0iCrV3k7.jpg' },
              height: { type: 'number', example: 1500 },
              width: { type: 'number', example: 1000 },
              iso_639_1: { type: 'string', example: 'en' },
              vote_average: { type: 'number', example: 7.8 },
              vote_count: { type: 'number', example: 67 },
            },
          },
        },
        logos: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              aspect_ratio: { type: 'number', example: 3.2 },
              file_path: { type: 'string', example: '/9O7gL5TRlN5N4k2F6lY9hN2Z7kL.png' },
              height: { type: 'number', example: 200 },
              width: { type: 'number', example: 640 },
              iso_639_1: { type: 'string', example: 'en' },
              vote_average: { type: 'number', example: 6.2 },
              vote_count: { type: 'number', example: 12 },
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
  async getTvImages(
    @Param('tv_id') tvId: string,
    @Query('language') language?: string,
    @Query('include_image_language') includeImageLanguage?: string,
  ) {
    const tvIdNum = parseInt(tvId, 10);
    if (isNaN(tvIdNum)) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    const images = await this.imagesService.getTvImages(tvIdNum, language, includeImageLanguage);
    
    if (!images) {
      return { status_code: 404, status_message: 'TV show not found' };
    }

    return images;
  }
}