import { MovieExternalIdsResponse, TvExternalIdsResponse } from 'moviedb-promise';
export declare class TMDBExternalIdsService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchExternalIds(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<MovieExternalIdsResponse | TvExternalIdsResponse>;
}
