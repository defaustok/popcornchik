import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { normalizeLanguageCode, isUkrainianLanguageCode } from '../../common/utils/language.utils';

@Injectable()
export class LocalTmdbCollectionService {
  constructor(private readonly prisma: PrismaService) {}

  async getCollectionDetails(collectionId: number, language: string = 'en-US') {
    const collection = await this.prisma.collection.findUnique({
      where: { id: collectionId },
      include: {
        translations: true,
        parts: {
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
            orderIndex: 'asc',
          },
        },
      },
    });

    if (!collection) {
      return null;
    }

    // Parse language with Ukrainian fallback
    const normalizedLanguage = normalizeLanguageCode(language);
    let iso6391: string;
    let iso31661: string;
    
    if (isUkrainianLanguageCode(normalizedLanguage)) {
      iso6391 = 'uk';
      iso31661 = 'UK';
    } else {
      const [lang, region] = normalizedLanguage.split('-');
      iso6391 = lang;
      iso31661 = region || 'US';
    }

    const translation = collection.translations.find(
      (t: any) => t.iso6391 === iso6391 && t.iso31661 === iso31661
    );

    // Use translation values if available, otherwise fall back to collection values
    const name = translation?.name || collection.name;
    const overview = translation?.overview || collection.overview;
    const posterPath = (translation as any)?.posterPath || collection.posterPath;
    const backdropPath = (translation as any)?.backdropPath || collection.backdropPath;

    return {
      id: collection.id,
      name: name,
      original_language: collection.originalLanguage,
      original_name: collection.originalName,
      overview: overview,
      poster_path: posterPath,
      backdrop_path: backdropPath,
      parts: collection.parts.map((part: any) => {
        const video = part.video;
        // Find video translation with Ukrainian fallback
        let videoTranslation: any = null;
        if (isUkrainianLanguageCode(normalizedLanguage)) {
          // Try UK variant first
          videoTranslation = video.translations.find((t: any) => 
            t.translation?.iso6391 === 'uk' && t.translation?.iso31661 === 'UK'
          )?.translation;
          // If UK not found, try UA variant
          if (!videoTranslation) {
            videoTranslation = video.translations.find((t: any) => 
              t.translation?.iso6391 === 'uk' && t.translation?.iso31661 === 'UA'
            )?.translation;
          }
          // If neither found, try any Ukrainian translation
          if (!videoTranslation) {
            videoTranslation = video.translations.find((t: any) => 
              t.translation?.iso6391 === 'uk'
            )?.translation;
          }
        } else {
          // For other languages, find exact match
          videoTranslation = video.translations.find(
            (t: any) => t.translation?.iso6391 === iso6391 && 
                       t.translation?.iso31661 === iso31661
          )?.translation;
        }
        return {
          adult: video.adult,
          backdrop_path: video.backdropPath,
          id: video.id,
          title: videoTranslation?.title || video.originalTitle,
          original_title: video.originalTitle,
          overview: videoTranslation?.overview || video.overview,
          poster_path: video.posterPath,
          media_type: video.mediaType,
          original_language: video.originalLanguage,
          genre_ids: video.genres.map((g: any) => g.genreId),
          popularity: video.popularity,
          release_date: video.releaseDate,
          video: video.video,
          vote_average: video.voteAverage,
          vote_count: video.voteCount,
        };
      }),
    };
  }

  async getCollectionImages(collectionId: number) {
    const collection = await this.prisma.collection.findUnique({
      where: { id: collectionId },
      select: {
        id: true,
        backdropPath: true,
        posterPath: true,
      },
    });

    if (!collection) {
      return null;
    }

    // Create mock image data based on available paths
    const backdrops = collection.backdropPath ? [{
      aspect_ratio: 1.78,
      height: 1080,
      iso_639_1: null,
      file_path: collection.backdropPath,
      vote_average: 5.5,
      vote_count: 10,
      width: 1920,
    }] : [];

    const posters = collection.posterPath ? [{
      aspect_ratio: 0.67,
      height: 2048,
      iso_639_1: null,
      file_path: collection.posterPath,
      vote_average: 5.5,
      vote_count: 10,
      width: 1365,
    }] : [];

    return {
      id: collection.id,
      backdrops,
      posters,
    };
  }

  async getCollectionTranslations(collectionId: number) {
    const collection = await this.prisma.collection.findUnique({
      where: { id: collectionId },
      include: {
        translations: true,
      },
    });

    if (!collection) {
      return null;
    }

    return {
      id: collection.id,
      translations: collection.translations.map(translation => ({
        iso_3166_1: translation.iso31661,
        iso_639_1: translation.iso6391,
        name: translation.name,
        english_name: translation.englishName,
        data: {
          title: translation.name,
          overview: translation.overview,
          homepage: null,
          poster_path: (translation as any).posterPath,
          backdrop_path: (translation as any).backdropPath,
        },
      })),
    };
  }
}