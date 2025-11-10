import { MovieKeywordResponse, TvKeywordsResponse } from 'moviedb-promise';
export declare class TMDBKeywordsService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchKeywords(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<MovieKeywordResponse | TvKeywordsResponse>;
}
