import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { normalizeLanguageCode, normalizeIso6391, normalizeIso31661, isUkrainianLanguageCode } from '../../common/utils/language.utils';

@Injectable()
export class LocalTmdbBaseService {
  constructor(protected prisma: PrismaService) {}

  /**
   * Parses language parameter and handles Ukrainian language variants
   * Returns normalized iso6391 and iso31661 codes with fallback logic
   */
  protected parseLanguageWithUkrainianFallback(language: string): { iso6391: string; iso31661?: string } {
    if (!language) return { iso6391: '' };

    // Normalize the language code first
    const normalizedLanguage = normalizeLanguageCode(language);
    
    // Handle Ukrainian language variants
    if (isUkrainianLanguageCode(normalizedLanguage)) {
      return { iso6391: 'uk', iso31661: 'UK' };
    }

    // For other languages, parse normally
    const [lang, region] = normalizedLanguage.split('-');
    return { iso6391: lang, iso31661: region };
  }

  /**
   * Finds translation with Ukrainian fallback logic
   * For Ukrainian language, tries UK variant first, then UA variant
   */
  protected findTranslationWithUkrainianFallback(translations: any[], language: string): any {
    if (!language || !translations || translations.length === 0) return null;

    const { iso6391, iso31661 } = this.parseLanguageWithUkrainianFallback(language);
    
    if (!iso6391) return null;

    // For Ukrainian language, try UK variant first, then UA variant
    if (iso6391 === 'uk') {
      // Try UK variant first
      let translation = translations.find((t: any) => {
        const translationData = t.translation || t;
        return translationData.iso6391 === 'uk' && translationData.iso31661 === 'UK';
      });
      
      // If UK not found, try UA variant
      if (!translation) {
        translation = translations.find((t: any) => {
          const translationData = t.translation || t;
          return translationData.iso6391 === 'uk' && translationData.iso31661 === 'UA';
        });
      }
      
      // If neither UK nor UA found, return any Ukrainian translation
      if (!translation) {
        translation = translations.find((t: any) => {
          const translationData = t.translation || t;
          return translationData.iso6391 === 'uk';
        });
      }
      
      return translation;
    }

    // For other languages, find exact match
    return translations.find((t: any) => {
      const translationData = t.translation || t;
      return translationData.iso6391 === iso6391 && (!iso31661 || translationData.iso31661 === iso31661);
    });
  }

  protected formatVideoForResponse(video: any, language?: string) {
    if (!video) return null;

    // Parse language parameter to get iso6391 and iso31661 codes
    let iso6391: string | undefined;
    let iso31661: string | undefined;
    let genreIso6391: string | undefined;
    let genreIso31661: string | undefined;
    if (language) {
      // Normalize the language code first
      const normalizedLanguage = normalizeLanguageCode(language);
      const [lang, region] = normalizedLanguage.split('-');
      iso6391 = lang;
      iso31661 = region;
      genreIso6391 = lang;
      genreIso31661 = region;
      
      // Special handling for Ukrainian variants
      if (isUkrainianLanguageCode(normalizedLanguage)) {
        // For movie translations, use normalized uk-UK
        iso6391 = 'uk';
        iso31661 = 'UK';
        // For genre translations, try both UK and UA variants
        genreIso31661 = 'UK'; // Try UK first, fallback to UA if not found
      }
    }

    // Find the appropriate translation based on language
    const translation = video.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
    })?.translation;

    // Find collection translation if available
    const collectionTranslation = video.collection?.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
    });

    // Use localized poster/backdrop paths from translation if available, otherwise fall back to video's paths
    const localizedPosterPath = translation?.posterPath || video.posterPath;
    const localizedBackdropPath = translation?.backdropPath || video.backdropPath;

    return {
      adult: video.adult,
      backdrop_path: localizedBackdropPath || null,
      belongs_to_collection: video.collection ? {
        id: video.collection.id,
        name: collectionTranslation?.name || video.collection.name,
        poster_path: collectionTranslation?.posterPath || video.collection.posterPath,
        backdrop_path: collectionTranslation?.backdropPath || video.collection.backdropPath,
      } : null,
      budget: video.budget,
      genres: video.genres?.map((vg: any) => {
        let genreTranslation: any = null;
        
        // Special handling for Ukrainian variants
        if (isUkrainianLanguageCode(normalizeLanguageCode(language || ''))) {
          // Try UK variant first
          genreTranslation = vg.genre.translations?.find((t: any) => 
            t.iso6391 === 'uk' && t.iso31661 === 'UK'
          );
          // If UK not found, try UA variant
          if (!genreTranslation) {
            genreTranslation = vg.genre.translations?.find((t: any) => 
              t.iso6391 === 'uk' && t.iso31661 === 'UA'
            );
          }
        } else {
          // Regular language handling
          genreTranslation = vg.genre.translations?.find((t: any) => {
            if (!genreIso6391) return false;
            return t.iso6391 === genreIso6391 && (!genreIso31661 || t.iso31661 === genreIso31661);
          });
          
          // Special fallback for English variants
          if (!genreTranslation && genreIso6391 === 'en') {
            // If en-EN not found, try en-US as fallback
            genreTranslation = vg.genre.translations?.find((t: any) => 
              t.iso6391 === 'en' && t.iso31661 === 'US'
            );
          }
        }
        
        return {
          id: vg.genre.id,
          name: genreTranslation?.name || vg.genre?.name || 'Unknown',
        };
      }) || [],
      homepage: translation?.homepage || null,
      id: video.id,
      imdb_id: video.imdbId,
      original_language: video.originalLanguage,
      original_title: video.originalTitle,
      overview: translation?.overview || video.overview,
      popularity: video.popularity,
      poster_path: localizedPosterPath || null,
      production_companies: video.companies?.map((vc: any) => ({
        id: vc.company.id,
        logo_path: vc.company.logoPath,
        name: vc.company.name,
        origin_country: vc.company.originCountry,
      })) || [],
      production_countries: video.countries?.map((vc: any) => ({
        iso_3166_1: vc.country.iso3166,
        name: vc.country.name,
      })) || [],
      release_date: video.releaseDate,
      revenue: video.revenue,
      runtime: video.runtime,
      spoken_languages: video.languages?.map((vl: any) => ({
        english_name: vl.language.englishName,
        iso_639_1: vl.language.iso639,
        name: vl.language.name,
      })) || [],
      status: video.status,
      tagline: translation?.tagline || null,
      title: translation?.title || video.originalTitle,
      video: video.video,
      vote_average: video.voteAverage,
      vote_count: video.voteCount,
    };
  }

  protected formatPersonForResponse(person: any, language?: string) {
    if (!person) return null;

    // Parse language parameter to get iso6391 and iso31661 codes
    let iso6391: string | undefined;
    let iso31661: string | undefined;
    if (language) {
      // Normalize the language code first
      const normalizedLanguage = normalizeLanguageCode(language);
      const [lang, region] = normalizedLanguage.split('-');
      iso6391 = lang;
      iso31661 = region;
    }

    // Find the appropriate translation based on language
    const translation = person.person.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
    });

    return {
      adult: false, // Default since we don't store adult field
      gender: 0, // Default since we don't store gender
      id: person.id,
      known_for_department: null, // Not stored in our database
      name: translation?.name || person.person.name,
      original_name: person.person.translations?.find((t: any) => t.iso6391 === 'en')?.englishName || person.person.name,
      popularity: person.person.popularity || 0,
      profile_path: person.person.profilePath,
      cast_id: person.castId,
      character: person.character,
      credit_id: person.creditId,
      order: person.order,
    };
  }

  protected formatCrewForResponse(crew: any, language?: string) {
    if (!crew) return null;

    // Parse language parameter to get iso6391 and iso31661 codes
    let iso6391: string | undefined;
    let iso31661: string | undefined;
    if (language) {
      // Normalize the language code first
      const normalizedLanguage = normalizeLanguageCode(language);
      const [lang, region] = normalizedLanguage.split('-');
      iso6391 = lang;
      iso31661 = region;
    }

    // Find the appropriate translation based on language
    const translation = crew.person.translations?.find((t: any) => {
      if (!iso6391) return false;
      return t.iso6391 === iso6391 && (!iso31661 || t.iso31661 === iso31661);
    });

    return {
      adult: false, // Default since we don't store adult field
      gender: 0, // Default since we don't store gender
      id: crew.id,
      known_for_department: null, // Not stored in our database
      name: translation?.name || crew.person.name,
      original_name: crew.person.translations?.find((t: any) => t.iso6391 === 'en')?.englishName || crew.person.name,
      popularity: crew.person.popularity || 0,
      profile_path: crew.person.profilePath,
      credit_id: crew.creditId,
      department: crew.department,
      job: crew.job,
    };
  }

  protected formatImageForResponse(image: any, imageType: string) {
    if (!image) return null;

    return {
      aspect_ratio: image.image.aspectRatio,
      file_path: image.image.filePath,
      height: image.image.height,
      iso_639_1: image.image.language,
      vote_average: image.image.voteAverage,
      vote_count: image.image.voteCount,
      width: image.image.width,
    };
  }

  protected formatVideoForMediaResponse(video: any, language?: string) {
    if (!video) return null;

    return {
      id: video.id,
      iso_639_1: video.iso6391,
      iso_3166_1: video.iso31661,
      key: video.key,
      name: video.name,
      official: video.official,
      published_at: video.publishedAt,
      site: video.site,
      size: video.size,
      type: video.type,
    };
  }

  protected formatReviewForResponse(review: any) {
    if (!review) return null;

    return {
      id: review.id,
      author: review.review.author,
      author_details: review.review.authorDetails,
      content: review.review.content,
      created_at: review.review.createdAt,
      iso_639_1: review.review.iso6391,
      media_id: review.videoId,
      media_title: review.video?.originalTitle,
      media_type: review.video?.mediaType,
      updated_at: review.review.updatedAt,
      url: review.review.url,
    };
  }
}