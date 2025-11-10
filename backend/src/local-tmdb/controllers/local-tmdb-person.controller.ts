import {
  Controller,
  Get,
  Param,
  Query,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LocalTmdbPersonService } from '../services/local-tmdb-person.service';

@ApiTags('TMDB Local API - Person')
@Controller('local-tmdb/person')
export class LocalTmdbPersonController {
  constructor(private readonly personService: LocalTmdbPersonService) {}

  @Get(':person_id')
  @ApiOperation({ 
    summary: 'Get person details',
    description: 'Query the top level details of a person.'
  })
  @ApiParam({ 
    name: 'person_id', 
    description: 'The person ID', 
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
    description: 'Person details retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        adult: { type: 'boolean', example: false },
        also_known_as: { type: 'array', items: { type: 'string' }, example: ['Tom Cruise'] },
        biography: { type: 'string', example: 'Thomas Cruise Mapother IV is an American actor and producer.' },
        birthday: { type: 'string', example: '1962-07-03' },
        deathday: { type: 'string', nullable: true, example: null },
        gender: { type: 'number', example: 2 },
        homepage: { type: 'string', nullable: true, example: null },
        id: { type: 'number', example: 1 },
        imdb_id: { type: 'string', example: 'nm0000129' },
        known_for_department: { type: 'string', example: 'Acting' },
        name: { type: 'string', example: 'Tom Cruise' },
        place_of_birth: { type: 'string', example: 'Syracuse, New York, USA' },
        popularity: { type: 'number', example: 45.67 },
        profile_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Person not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 34 },
        status_message: { type: 'string', example: 'The resource you requested could not be found.' },
        success: { type: 'boolean', example: false },
      },
    },
  })
  async getPersonDetails(
    @Param('person_id', ParseIntPipe) personId: number,
    @Query('language') language: string = 'en-US',
  ) {
    const person = await this.personService.getPersonDetails(personId, language);
    if (!person) {
      throw new NotFoundException({
        status_code: 34,
        status_message: 'The resource you requested could not be found.',
        success: false,
      });
    }
    return person;
  }

  @Get(':person_id/combined_credits')
  @ApiOperation({ 
    summary: 'Get combined movie and TV credits',
    description: 'Get the combined movie and TV credits that belong to a person.'
  })
  @ApiParam({ 
    name: 'person_id', 
    description: 'The person ID', 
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
    description: 'Combined credits retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        cast: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              adult: { type: 'boolean', example: false },
              backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
              id: { type: 'number', example: 671 },
              original_language: { type: 'string', example: 'en' },
              original_title: { type: 'string', example: 'Harrison Ford' },
              overview: { type: 'string', example: 'A movie overview...' },
              popularity: { type: 'number', example: 45.67 },
              poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              release_date: { type: 'string', example: '2023-01-01' },
              title: { type: 'string', example: 'Movie Title' },
              video: { type: 'boolean', example: false },
              vote_average: { type: 'number', example: 7.5 },
              vote_count: { type: 'number', example: 1000 },
              character: { type: 'string', example: 'John Doe' },
              credit_id: { type: 'string', example: '52fe44b79251416c7502563f' },
              order: { type: 'number', example: 1 },
              media_type: { type: 'string', example: 'movie' },
            },
          },
        },
        crew: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              adult: { type: 'boolean', example: false },
              backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
              id: { type: 'number', example: 671 },
              original_language: { type: 'string', example: 'en' },
              original_title: { type: 'string', example: 'Harrison Ford' },
              overview: { type: 'string', example: 'A movie overview...' },
              popularity: { type: 'number', example: 45.67 },
              poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              release_date: { type: 'string', example: '2023-01-01' },
              title: { type: 'string', example: 'Movie Title' },
              video: { type: 'boolean', example: false },
              vote_average: { type: 'number', example: 7.5 },
              vote_count: { type: 'number', example: 1000 },
              credit_id: { type: 'string', example: '52fe44b79251416c7502563f' },
              department: { type: 'string', example: 'Directing' },
              job: { type: 'string', example: 'Director' },
              media_type: { type: 'string', example: 'movie' },
            },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Person not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 34 },
        status_message: { type: 'string', example: 'The resource you requested could not be found.' },
        success: { type: 'boolean', example: false },
      },
    },
  })
  async getPersonCombinedCredits(
    @Param('person_id', ParseIntPipe) personId: number,
    @Query('language') language: string = 'en-US',
  ) {
    const credits = await this.personService.getPersonCombinedCredits(personId, language);
    if (!credits) {
      throw new NotFoundException({
        status_code: 34,
        status_message: 'The resource you requested could not be found.',
        success: false,
      });
    }
    return credits;
  }

  @Get(':person_id/movie_credits')
  @ApiOperation({ 
    summary: 'Get movie credits',
    description: 'Get the movie credits for a person.'
  })
  @ApiParam({ 
    name: 'person_id', 
    description: 'The person ID', 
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
    description: 'Movie credits retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        cast: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              adult: { type: 'boolean', example: false },
              backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
              id: { type: 'number', example: 671 },
              original_language: { type: 'string', example: 'en' },
              original_title: { type: 'string', example: 'Harrison Ford' },
              overview: { type: 'string', example: 'A movie overview...' },
              popularity: { type: 'number', example: 45.67 },
              poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              release_date: { type: 'string', example: '2023-01-01' },
              title: { type: 'string', example: 'Movie Title' },
              video: { type: 'boolean', example: false },
              vote_average: { type: 'number', example: 7.5 },
              vote_count: { type: 'number', example: 1000 },
              character: { type: 'string', example: 'John Doe' },
              credit_id: { type: 'string', example: '52fe44b79251416c7502563f' },
              order: { type: 'number', example: 1 },
            },
          },
        },
        crew: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              adult: { type: 'boolean', example: false },
              backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
              id: { type: 'number', example: 671 },
              original_language: { type: 'string', example: 'en' },
              original_title: { type: 'string', example: 'Harrison Ford' },
              overview: { type: 'string', example: 'A movie overview...' },
              popularity: { type: 'number', example: 45.67 },
              poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              release_date: { type: 'string', example: '2023-01-01' },
              title: { type: 'string', example: 'Movie Title' },
              video: { type: 'boolean', example: false },
              vote_average: { type: 'number', example: 7.5 },
              vote_count: { type: 'number', example: 1000 },
              credit_id: { type: 'string', example: '52fe44b79251416c7502563f' },
              department: { type: 'string', example: 'Directing' },
              job: { type: 'string', example: 'Director' },
            },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Person not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 34 },
        status_message: { type: 'string', example: 'The resource you requested could not be found.' },
        success: { type: 'boolean', example: false },
      },
    },
  })
  async getPersonMovieCredits(
    @Param('person_id', ParseIntPipe) personId: number,
    @Query('language') language: string = 'en-US',
  ) {
    const credits = await this.personService.getPersonMovieCredits(personId, language);
    if (!credits) {
      throw new NotFoundException({
        status_code: 34,
        status_message: 'The resource you requested could not be found.',
        success: false,
      });
    }
    return credits;
  }

  @Get(':person_id/tv_credits')
  @ApiOperation({ 
    summary: 'Get TV credits',
    description: 'Get the TV credits that belong to a person.'
  })
  @ApiParam({ 
    name: 'person_id', 
    description: 'The person ID', 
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
    description: 'TV credits retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        cast: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              adult: { type: 'boolean', example: false },
              backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
              id: { type: 'number', example: 671 },
              original_language: { type: 'string', example: 'en' },
              original_name: { type: 'string', example: 'Harrison Ford' },
              overview: { type: 'string', example: 'A TV show overview...' },
              popularity: { type: 'number', example: 45.67 },
              poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              first_air_date: { type: 'string', example: '2023-01-01' },
              name: { type: 'string', example: 'TV Show Title' },
              vote_average: { type: 'number', example: 7.5 },
              vote_count: { type: 'number', example: 1000 },
              character: { type: 'string', example: 'John Doe' },
              credit_id: { type: 'string', example: '52fe44b79251416c7502563f' },
              episode_count: { type: 'number', example: 10 },
            },
          },
        },
        crew: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              adult: { type: 'boolean', example: false },
              backdrop_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              genre_ids: { type: 'array', items: { type: 'number' }, example: [28, 12] },
              id: { type: 'number', example: 671 },
              original_language: { type: 'string', example: 'en' },
              original_name: { type: 'string', example: 'Harrison Ford' },
              overview: { type: 'string', example: 'A TV show overview...' },
              popularity: { type: 'number', example: 45.67 },
              poster_path: { type: 'string', example: '/kU3B75TyRiCg2HVIFajrPLg5n8s.jpg' },
              first_air_date: { type: 'string', example: '2023-01-01' },
              name: { type: 'string', example: 'TV Show Title' },
              vote_average: { type: 'number', example: 7.5 },
              vote_count: { type: 'number', example: 1000 },
              credit_id: { type: 'string', example: '52fe44b79251416c7502563f' },
              department: { type: 'string', example: 'Directing' },
              episode_count: { type: 'number', example: 10 },
              job: { type: 'string', example: 'Director' },
            },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Person not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 34 },
        status_message: { type: 'string', example: 'The resource you requested could not be found.' },
        success: { type: 'boolean', example: false },
      },
    },
  })
  async getPersonTvCredits(
    @Param('person_id', ParseIntPipe) personId: number,
    @Query('language') language: string = 'en-US',
  ) {
    const credits = await this.personService.getPersonTvCredits(personId, language);
    if (!credits) {
      throw new NotFoundException({
        status_code: 34,
        status_message: 'The resource you requested could not be found.',
        success: false,
      });
    }
    return credits;
  }

  @Get(':person_id/images')
  @ApiOperation({ 
    summary: 'Get person images',
    description: 'Get the profile images that belong to a person.'
  })
  @ApiParam({ 
    name: 'person_id', 
    description: 'The person ID', 
    example: 1 
  })
  @ApiResponse({
    status: 200,
    description: 'Person images retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        profiles: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              aspect_ratio: { type: 'number', example: 0.67 },
              height: { type: 'number', example: 2048 },
              iso_639_1: { type: 'string', nullable: true, example: null },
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
    description: 'Person not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 34 },
        status_message: { type: 'string', example: 'The resource you requested could not be found.' },
        success: { type: 'boolean', example: false },
      },
    },
  })
  async getPersonImages(
    @Param('person_id', ParseIntPipe) personId: number,
  ) {
    const images = await this.personService.getPersonImages(personId);
    if (!images) {
      throw new NotFoundException({
        status_code: 34,
        status_message: 'The resource you requested could not be found.',
        success: false,
      });
    }
    return images;
  }

  @Get(':person_id/external_ids')
  @ApiOperation({ 
    summary: 'Get external IDs',
    description: 'Get the external ID\'s that belong to a person.'
  })
  @ApiParam({ 
    name: 'person_id', 
    description: 'The person ID', 
    example: 1 
  })
  @ApiResponse({
    status: 200,
    description: 'External IDs retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        imdb_id: { type: 'string', example: 'nm0000129' },
        facebook_id: { type: 'string', example: 'TomCruise' },
        instagram_id: { type: 'string', example: 'tomcruise' },
        twitter_id: { type: 'string', example: 'TomCruise' },
        wikidata_id: { type: 'string', example: 'Q37012' },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Person not found',
    schema: {
      type: 'object',
      properties: {
        status_code: { type: 'number', example: 34 },
        status_message: { type: 'string', example: 'The resource you requested could not be found.' },
        success: { type: 'boolean', example: false },
      },
    },
  })
  async getPersonExternalIds(
    @Param('person_id', ParseIntPipe) personId: number,
  ) {
    const externalIds = await this.personService.getPersonExternalIds(personId);
    if (!externalIds) {
      throw new NotFoundException({
        status_code: 34,
        status_message: 'The resource you requested could not be found.',
        success: false,
      });
    }
    return externalIds;
  }
}