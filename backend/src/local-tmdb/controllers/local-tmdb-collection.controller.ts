import {
  Controller,
  Get,
  Param,
  Query,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbCollectionService } from '../services/local-tmdb-collection.service';

@ApiTags('TMDB Local API - Collection')
@Controller('local-tmdb/collection')
export class LocalTmdbCollectionController {
  constructor(private readonly collectionService: LocalTmdbCollectionService) {}

  @Get(':collection_id')
  @ApiOperation({ 
    summary: 'Get collection details',
    description: 'Query collection details by ID.'
  })
  @ApiParam({ 
    name: 'collection_id', 
    description: 'The collection ID', 
    example: 1 
  })
  @ApiQuery({ 
    name: 'language', 
    description: 'Language in ISO 639-1 format', 
    required: false, 
    example: 'en-US' 
  })
  @ApiResponse({
    status: 200,
    description: 'Collection details retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        name: { type: 'string', example: 'Star Wars Collection' },
        overview: { type: 'string', example: 'An epic space opera franchise...' },
        poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
        backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
        parts: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              adult: { type: 'boolean', example: false },
              backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
              id: { type: 'number', example: 671 },
              original_language: { type: 'string', example: 'en' },
              original_title: { type: 'string', example: 'Star Wars' },
              overview: { type: 'string', example: 'A movie overview...' },
              popularity: { type: 'number', example: 45.67 },
              poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              release_date: { type: 'string', example: '2023-01-01' },
              title: { type: 'string', example: 'Star Wars' },
              video: { type: 'boolean', example: false },
              vote_average: { type: 'number', example: 7.5 },
              vote_count: { type: 'number', example: 1000 },
            },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Collection not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 34 },
        status_message: { type: 'string', example: 'The resource you requested could not be found.' },
        success: { type: 'boolean', example: false },
      },
    },
  })
  async getCollectionDetails(
    @Param('collection_id', ParseIntPipe) collectionId: number,
    @Query('language') language: string = 'en-US',
  ) {
    const collection = await this.collectionService.getCollectionDetails(collectionId, language);
    if (!collection) {
      throw new NotFoundException({
        status_code: 34,
        status_message: 'The resource you requested could not be found.',
        success: false,
      });
    }
    return collection;
  }

  @Get(':collection_id/images')
  @ApiOperation({ 
    summary: 'Get collection images',
    description: 'Get the images for a collection by ID.'
  })
  @ApiParam({ 
    name: 'collection_id', 
    description: 'The collection ID', 
    example: 1 
  })
  @ApiResponse({
    status: 200,
    description: 'Collection images retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        backdrops: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              aspect_ratio: { type: 'number', example: 1.78 },
              height: { type: 'number', example: 1080 },
              iso_639_1: { type: 'string', example: 'en' },
              file_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              vote_average: { type: 'number', example: 5.5 },
              vote_count: { type: 'number', example: 10 },
              width: { type: 'number', example: 1920 },
            },
          },
        },
        posters: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              aspect_ratio: { type: 'number', example: 0.67 },
              height: { type: 'number', example: 2048 },
              iso_639_1: { type: 'string', example: 'en' },
              file_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              vote_average: { type: 'number', example: 5.5 },
              vote_count: { type: 'number', example: 10 },
              width: { type: 'number', example: 1365 },
            },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Collection not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 34 },
        status_message: { type: 'string', example: 'The resource you requested could not be found.' },
        success: { type: 'boolean', example: false },
      },
    },
  })
  async getCollectionImages(
    @Param('collection_id', ParseIntPipe) collectionId: number,
  ) {
    const images = await this.collectionService.getCollectionImages(collectionId);
    if (!images) {
      throw new NotFoundException({
        status_code: 34,
        status_message: 'The resource you requested could not be found.',
        success: false,
      });
    }
    return images;
  }

  @Get(':collection_id/translations')
  @ApiOperation({ 
    summary: 'Get collection translations',
    description: 'Get the translations for a collection by ID.'
  })
  @ApiParam({ 
    name: 'collection_id', 
    description: 'The collection ID', 
    example: 1 
  })
  @ApiResponse({
    status: 200,
    description: 'Collection translations retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        translations: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              iso_3166_1: { type: 'string', example: 'US' },
              iso_639_1: { type: 'string', example: 'en' },
              name: { type: 'string', example: 'Star Wars Collection' },
              english_name: { type: 'string', example: 'English' },
              data: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Star Wars Collection' },
                  overview: { type: 'string', example: 'An epic space opera franchise...' },
                  homepage: { type: 'string', example: 'https://www.starwars.com' },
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
    description: 'Collection not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 34 },
        status_message: { type: 'string', example: 'The resource you requested could not be found.' },
        success: { type: 'boolean', example: false },
      },
    },
  })
  async getCollectionTranslations(
    @Param('collection_id', ParseIntPipe) collectionId: number,
  ) {
    const translations = await this.collectionService.getCollectionTranslations(collectionId);
    if (!translations) {
      throw new NotFoundException({
        status_code: 34,
        status_message: 'The resource you requested could not be found.',
        success: false,
      });
    }
    return translations;
  }
}