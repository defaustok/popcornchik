/**
 * Language normalization utilities to ensure consistent language codes
 * throughout the application, particularly for Ukrainian localization
 */

/**
 * Normalizes Ukrainian language codes to the standard uk-UK format
 * Handles various Ukrainian variants like ua-UA, uk-UA, uk-UK, etc.
 */
export function normalizeUkrainianLanguageCode(languageCode: string): string {
  if (!languageCode) return languageCode;
  
  const lowerCode = languageCode.toLowerCase();
  
  // Check if this is a Ukrainian language code variant
  if (lowerCode.startsWith('uk-') || lowerCode.startsWith('ua-')) {
    return 'uk-UK';
  }
  
  return languageCode;
}

/**
 * Normalizes any language code to standard format
 * Currently handles Ukrainian variants, but can be extended for other languages
 */
export function normalizeLanguageCode(languageCode: string): string {
  if (!languageCode) return languageCode;
  
  // Handle Ukrainian variants
  const normalizedUkrainian = normalizeUkrainianLanguageCode(languageCode);
  if (normalizedUkrainian !== languageCode) {
    return normalizedUkrainian;
  }
  
  // For other languages, ensure consistent case (lowercase language, uppercase region)
  const parts = languageCode.split('-');
  if (parts.length === 2) {
    return `${parts[0].toLowerCase()}-${parts[1].toUpperCase()}`;
  }
  
  return languageCode;
}

/**
 * Normalizes ISO 639-1 language codes (2-letter codes)
 */
export function normalizeIso6391(iso6391: string): string {
  if (!iso6391) return iso6391;
  
  // Handle Ukrainian variants
  if (iso6391.toLowerCase() === 'uk' || iso6391.toLowerCase() === 'ua') {
    return 'uk';
  }
  
  return iso6391.toLowerCase();
}

/**
 * Normalizes ISO 3166-1 region codes (2-letter country codes)
 */
export function normalizeIso31661(iso31661: string): string {
  if (!iso31661) return iso31661;
  
  // For Ukrainian variants, always use UK (United Kingdom) as the standard
  if (iso31661.toUpperCase() === 'UA' || iso31661.toUpperCase() === 'UK') {
    return 'UK';
  }
  
  return iso31661.toUpperCase();
}

/**
 * Checks if a language code represents Ukrainian
 */
export function isUkrainianLanguageCode(languageCode: string): boolean {
  if (!languageCode) return false;
  
  const normalized = normalizeUkrainianLanguageCode(languageCode);
  return normalized === 'uk-UK';
}