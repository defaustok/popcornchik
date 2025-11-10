import { CreditsResponse } from 'moviedb-promise';
export declare class TMDBCreditsService {
    private readonly logger;
    private readonly tmdbClient;
    private readonly languages;
    constructor();
    fetchMultiLanguageCredits(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<Record<string, CreditsResponse>>;
    fetchCredits(tmdbId: number, mediaType: 'movie' | 'tv', language?: string): Promise<CreditsResponse>;
}
