import { MovieResponse, ShowResponse } from 'moviedb-promise';
export declare class TMDBDetailsService {
    private readonly logger;
    private readonly tmdbClient;
    private readonly languages;
    constructor();
    fetchMultiLanguageDetails(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<Record<string, MovieResponse | ShowResponse>>;
    fetchDetails(tmdbId: number, mediaType: 'movie' | 'tv', language?: string): Promise<MovieResponse | ShowResponse>;
}
