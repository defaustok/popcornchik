import { MovieTranslationsResponse, TvTranslationsResponse } from 'moviedb-promise';
export declare class TMDBTranslationsService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchTranslations(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<MovieTranslationsResponse | TvTranslationsResponse>;
}
