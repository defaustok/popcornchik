"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalTmdbPersonController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const local_tmdb_person_service_1 = require("../services/local-tmdb-person.service");
let LocalTmdbPersonController = class LocalTmdbPersonController {
    personService;
    constructor(personService) {
        this.personService = personService;
    }
    async getPersonDetails(personId, language = 'en-US') {
        const person = await this.personService.getPersonDetails(personId, language);
        if (!person) {
            throw new common_1.NotFoundException({
                status_code: 34,
                status_message: 'The resource you requested could not be found.',
                success: false,
            });
        }
        return person;
    }
    async getPersonCombinedCredits(personId, language = 'en-US') {
        const credits = await this.personService.getPersonCombinedCredits(personId, language);
        if (!credits) {
            throw new common_1.NotFoundException({
                status_code: 34,
                status_message: 'The resource you requested could not be found.',
                success: false,
            });
        }
        return credits;
    }
    async getPersonMovieCredits(personId, language = 'en-US') {
        const credits = await this.personService.getPersonMovieCredits(personId, language);
        if (!credits) {
            throw new common_1.NotFoundException({
                status_code: 34,
                status_message: 'The resource you requested could not be found.',
                success: false,
            });
        }
        return credits;
    }
    async getPersonTvCredits(personId, language = 'en-US') {
        const credits = await this.personService.getPersonTvCredits(personId, language);
        if (!credits) {
            throw new common_1.NotFoundException({
                status_code: 34,
                status_message: 'The resource you requested could not be found.',
                success: false,
            });
        }
        return credits;
    }
    async getPersonImages(personId) {
        const images = await this.personService.getPersonImages(personId);
        if (!images) {
            throw new common_1.NotFoundException({
                status_code: 34,
                status_message: 'The resource you requested could not be found.',
                success: false,
            });
        }
        return images;
    }
    async getPersonExternalIds(personId) {
        const externalIds = await this.personService.getPersonExternalIds(personId);
        if (!externalIds) {
            throw new common_1.NotFoundException({
                status_code: 34,
                status_message: 'The resource you requested could not be found.',
                success: false,
            });
        }
        return externalIds;
    }
};
exports.LocalTmdbPersonController = LocalTmdbPersonController;
__decorate([
    (0, common_1.Get)(':person_id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get person details',
        description: 'Query the top level details of a person.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'person_id',
        description: 'The person ID',
        example: 1
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language in ISO 639-1 format',
        required: false,
        example: 'en-US'
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    __param(0, (0, common_1.Param)('person_id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbPersonController.prototype, "getPersonDetails", null);
__decorate([
    (0, common_1.Get)(':person_id/combined_credits'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get combined movie and TV credits',
        description: 'Get the combined movie and TV credits that belong to a person.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'person_id',
        description: 'The person ID',
        example: 1
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language in ISO 639-1 format',
        required: false,
        example: 'en-US'
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    __param(0, (0, common_1.Param)('person_id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbPersonController.prototype, "getPersonCombinedCredits", null);
__decorate([
    (0, common_1.Get)(':person_id/movie_credits'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie credits',
        description: 'Get the movie credits for a person.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'person_id',
        description: 'The person ID',
        example: 1
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language in ISO 639-1 format',
        required: false,
        example: 'en-US'
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    __param(0, (0, common_1.Param)('person_id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbPersonController.prototype, "getPersonMovieCredits", null);
__decorate([
    (0, common_1.Get)(':person_id/tv_credits'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get TV credits',
        description: 'Get the TV credits that belong to a person.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'person_id',
        description: 'The person ID',
        example: 1
    }),
    (0, swagger_1.ApiQuery)({
        name: 'language',
        description: 'Language in ISO 639-1 format',
        required: false,
        example: 'en-US'
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    __param(0, (0, common_1.Param)('person_id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], LocalTmdbPersonController.prototype, "getPersonTvCredits", null);
__decorate([
    (0, common_1.Get)(':person_id/images'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get person images',
        description: 'Get the profile images that belong to a person.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'person_id',
        description: 'The person ID',
        example: 1
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    __param(0, (0, common_1.Param)('person_id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LocalTmdbPersonController.prototype, "getPersonImages", null);
__decorate([
    (0, common_1.Get)(':person_id/external_ids'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get external IDs',
        description: 'Get the external ID\'s that belong to a person.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'person_id',
        description: 'The person ID',
        example: 1
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    __param(0, (0, common_1.Param)('person_id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LocalTmdbPersonController.prototype, "getPersonExternalIds", null);
exports.LocalTmdbPersonController = LocalTmdbPersonController = __decorate([
    (0, swagger_1.ApiTags)('TMDB Local API - Person'),
    (0, common_1.Controller)('local-tmdb/person'),
    __metadata("design:paramtypes", [local_tmdb_person_service_1.LocalTmdbPersonService])
], LocalTmdbPersonController);
//# sourceMappingURL=local-tmdb-person.controller.js.map