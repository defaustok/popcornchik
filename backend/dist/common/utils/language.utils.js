"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeUkrainianLanguageCode = normalizeUkrainianLanguageCode;
exports.normalizeLanguageCode = normalizeLanguageCode;
exports.normalizeIso6391 = normalizeIso6391;
exports.normalizeIso31661 = normalizeIso31661;
exports.isUkrainianLanguageCode = isUkrainianLanguageCode;
function normalizeUkrainianLanguageCode(languageCode) {
    if (!languageCode)
        return languageCode;
    const lowerCode = languageCode.toLowerCase();
    if (lowerCode.startsWith('uk-') || lowerCode.startsWith('ua-')) {
        return 'uk-UK';
    }
    return languageCode;
}
function normalizeLanguageCode(languageCode) {
    if (!languageCode)
        return languageCode;
    const normalizedUkrainian = normalizeUkrainianLanguageCode(languageCode);
    if (normalizedUkrainian !== languageCode) {
        return normalizedUkrainian;
    }
    const parts = languageCode.split('-');
    if (parts.length === 2) {
        return `${parts[0].toLowerCase()}-${parts[1].toUpperCase()}`;
    }
    return languageCode;
}
function normalizeIso6391(iso6391) {
    if (!iso6391)
        return iso6391;
    if (iso6391.toLowerCase() === 'uk' || iso6391.toLowerCase() === 'ua') {
        return 'uk';
    }
    return iso6391.toLowerCase();
}
function normalizeIso31661(iso31661) {
    if (!iso31661)
        return iso31661;
    if (iso31661.toUpperCase() === 'UA' || iso31661.toUpperCase() === 'UK') {
        return 'UK';
    }
    return iso31661.toUpperCase();
}
function isUkrainianLanguageCode(languageCode) {
    if (!languageCode)
        return false;
    const normalized = normalizeUkrainianLanguageCode(languageCode);
    return normalized === 'uk-UK';
}
//# sourceMappingURL=language.utils.js.map