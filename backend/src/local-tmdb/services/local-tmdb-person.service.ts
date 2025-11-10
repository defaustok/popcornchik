import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';

@Injectable()
export class LocalTmdbPersonService {
  constructor(private readonly prisma: PrismaService) {}

  async getPersonDetails(personId: number, language: string = 'en-US') {
    const person = await this.prisma.person.findUnique({
      where: { id: personId },
      include: {
        translations: {
          where: {
            iso6391: language.split('-')[0],
            iso31661: language.split('-')[1] || 'US',
          },
          take: 1,
        },
      },
    });

    if (!person) {
      return null;
    }

    const translation = person.translations[0] || {
      name: null,
      biography: null,
      iso6391: 'en',
      iso31661: 'US',
    };

    return {
      id: person.id,
      name: translation.name || `Person ${person.id}`,
      biography: translation.biography,
      birthday: person.birthday,
      deathday: person.deathday,
      place_of_birth: person.birthplace,
      imdb_id: person.imdbId,
      popularity: person.popularity,
      profile_path: person.profilePath,
    };
  }

  async getPersonCombinedCredits(personId: number, language: string = 'en-US') {
    const person = await this.prisma.person.findUnique({
      where: { id: personId },
      include: {
        cast: {
          include: {
            video: {
              include: {
                genres: true,
                translations: {
                  include: {
                    translation: true,
                  },
                },
              },
            },
          },
          orderBy: {
            order: 'asc',
          },
        },
        crew: {
          include: {
            video: {
              include: {
                genres: true,
                translations: {
                  include: {
                    translation: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!person) {
      return null;
    }

    const cast = person.cast.map((cast: any) => {
      const translation = cast.video.translations.find(
        (t: any) => t.translation?.iso6391 === language.split('-')[0] && 
                   t.translation?.iso31661 === (language.split('-')[1] || 'US')
      )?.translation;
      return {
        adult: cast.video.adult,
        backdrop_path: cast.video.backdropPath,
        genre_ids: cast.video.genres.map((g: any) => g.genreId),
        id: cast.video.id,
        original_language: cast.video.originalLanguage,
        original_title: cast.video.originalTitle,
        overview: translation?.overview || cast.video.overview,
        popularity: cast.video.popularity,
        poster_path: cast.video.posterPath,
        release_date: cast.video.releaseDate,
        title: translation?.title || cast.video.title,
        video: cast.video.video,
        vote_average: cast.video.voteAverage,
        vote_count: cast.video.voteCount,
        character: cast.character,
        credit_id: cast.creditId,
        order: cast.order,
        media_type: cast.video.mediaType === 'movie' ? 'movie' : 'tv',
      };
    });

    const crew = person.crew.map((crew: any) => {
      const translation = crew.video.translations.find(
        (t: any) => t.translation?.iso6391 === language.split('-')[0] && 
                   t.translation?.iso31661 === (language.split('-')[1] || 'US')
      )?.translation;
      return {
        adult: crew.video.adult,
        backdrop_path: crew.video.backdropPath,
        genre_ids: crew.video.genres.map((g: any) => g.genreId),
        id: crew.video.id,
        original_language: crew.video.originalLanguage,
        original_title: crew.video.originalTitle,
        overview: translation?.overview || crew.video.overview,
        popularity: crew.video.popularity,
        poster_path: crew.video.posterPath,
        release_date: crew.video.releaseDate,
        title: translation?.title || crew.video.title,
        video: crew.video.video,
        vote_average: crew.video.voteAverage,
        vote_count: crew.video.voteCount,
        credit_id: crew.creditId,
        department: crew.department,
        job: crew.job,
        media_type: crew.video.mediaType === 'movie' ? 'movie' : 'tv',
      };
    });

    return {
      id: person.id,
      cast,
      crew,
    };
  }

  async getPersonMovieCredits(personId: number, language: string = 'en-US') {
    const person = await this.prisma.person.findUnique({
      where: { id: personId },
      include: {
        cast: {
          where: {
            video: {
              mediaType: 'movie',
            },
          },
          include: {
            video: {
              include: {
                genres: true,
                translations: {
                  include: {
                    translation: true,
                  },
                },
              },
            },
          },
          orderBy: {
            order: 'asc',
          },
        },
        crew: {
          where: {
            video: {
              mediaType: 'movie',
            },
          },
          include: {
            video: {
              include: {
                genres: true,
                translations: {
                  include: {
                    translation: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!person) {
      return null;
    }

    const cast = person.cast.map((cast: any) => {
      const translation = cast.video.translations.find(
        (t: any) => t.translation?.iso6391 === language.split('-')[0] && 
                   t.translation?.iso31661 === (language.split('-')[1] || 'US')
      )?.translation;
      return {
        adult: cast.video.adult,
        backdrop_path: cast.video.backdropPath,
        genre_ids: cast.video.genres.map((g: any) => g.genreId),
        id: cast.video.id,
        original_language: cast.video.originalLanguage,
        original_title: cast.video.originalTitle,
        overview: translation?.overview || cast.video.overview,
        popularity: cast.video.popularity,
        poster_path: cast.video.posterPath,
        release_date: cast.video.releaseDate,
        title: translation?.title || cast.video.originalTitle,
        video: cast.video.video,
        vote_average: cast.video.voteAverage,
        vote_count: cast.video.voteCount,
        character: cast.character,
        credit_id: cast.creditId,
        order: cast.order,
      };
    });

    const crew = person.crew.map((crew: any) => {
      const translation = crew.video.translations.find(
        (t: any) => t.translation?.iso6391 === language.split('-')[0] && 
                   t.translation?.iso31661 === (language.split('-')[1] || 'US')
      )?.translation;
      return {
        adult: crew.video.adult,
        backdrop_path: crew.video.backdropPath,
        genre_ids: crew.video.genres.map((g: any) => g.genreId),
        id: crew.video.id,
        original_language: crew.video.originalLanguage,
        original_title: crew.video.originalTitle,
        overview: translation?.overview || crew.video.overview,
        popularity: crew.video.popularity,
        poster_path: crew.video.posterPath,
        release_date: crew.video.releaseDate,
        title: translation?.title || crew.video.originalTitle,
        video: crew.video.video,
        vote_average: crew.video.voteAverage,
        vote_count: crew.video.voteCount,
        credit_id: crew.creditId,
        department: crew.department,
        job: crew.job,
      };
    });

    return {
      id: person.id,
      cast,
      crew,
    };
  }

  async getPersonTvCredits(personId: number, language: string = 'en-US') {
    const person = await this.prisma.person.findUnique({
      where: { id: personId },
      include: {
        cast: {
          where: {
            video: {
              mediaType: 'tv',
            },
          },
          include: {
            video: {
              include: {
                genres: true,
                translations: {
                  include: {
                    translation: true,
                  },
                },
              },
            },
          },
          orderBy: {
            order: 'asc',
          },
        },
        crew: {
          where: {
            video: {
              mediaType: 'tv',
            },
          },
          include: {
            video: {
              include: {
                genres: true,
                translations: {
                  include: {
                    translation: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!person) {
      return null;
    }

    const cast = person.cast.map((cast: any) => {
      const translation = cast.video.translations.find(
        (t: any) => t.translation?.iso6391 === language.split('-')[0] && 
                   t.translation?.iso31661 === (language.split('-')[1] || 'US')
      )?.translation;
      return {
        adult: cast.video.adult,
        backdrop_path: cast.video.backdropPath,
        genre_ids: cast.video.genres.map((g: any) => g.genreId),
        id: cast.video.id,
        original_language: cast.video.originalLanguage,
        original_name: cast.video.originalTitle,
        overview: translation?.overview || cast.video.overview,
        popularity: cast.video.popularity,
        poster_path: cast.video.posterPath,
        first_air_date: cast.video.releaseDate,
        name: translation?.name || cast.video.originalTitle,
        vote_average: cast.video.voteAverage,
        vote_count: cast.video.voteCount,
        character: cast.character,
        credit_id: cast.creditId,
        episode_count: cast.order,
      };
    });

    const crew = person.crew.map((crew: any) => {
      const translation = crew.video.translations.find(
        (t: any) => t.translation?.iso6391 === language.split('-')[0] && 
                   t.translation?.iso31661 === (language.split('-')[1] || 'US')
      )?.translation;
      return {
        adult: crew.video.adult,
        backdrop_path: crew.video.backdropPath,
        genre_ids: crew.video.genres.map((g: any) => g.genreId),
        id: crew.video.id,
        original_language: crew.video.originalLanguage,
        original_name: crew.video.originalTitle,
        overview: translation?.overview || crew.video.overview,
        popularity: crew.video.popularity,
        poster_path: crew.video.posterPath,
        first_air_date: crew.video.releaseDate,
        name: translation?.name || crew.video.originalTitle,
        vote_average: crew.video.voteAverage,
        vote_count: crew.video.voteCount,
        credit_id: crew.creditId,
        department: crew.department,
        episode_count: crew.order,
        job: crew.job,
      };
    });

    return {
      id: person.id,
      cast,
      crew,
    };
  }

  async getPersonImages(personId: number) {
    const person = await this.prisma.person.findUnique({
      where: { id: personId },
      select: {
        id: true,
        profilePath: true,
      },
    });

    if (!person) {
      return null;
    }

    // Create mock image data based on profile path
    const profiles = person.profilePath ? [{
      aspect_ratio: 0.67,
      height: 2048,
      iso_639_1: null,
      file_path: person.profilePath,
      vote_average: 5.5,
      vote_count: 10,
      width: 1365,
    }] : [];

    return {
      id: person.id,
      profiles,
    };
  }

  async getPersonExternalIds(personId: number) {
    const person = await this.prisma.person.findUnique({
      where: { id: personId },
      select: {
        id: true,
        imdbId: true,
      },
    });

    if (!person) {
      return null;
    }

    return {
      id: person.id,
      imdb_id: person.imdbId,
      facebook_id: null,
      instagram_id: null,
      twitter_id: null,
      wikidata_id: null,
    };
  }
}