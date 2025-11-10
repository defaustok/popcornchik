import { WatchProviderResponse } from 'moviedb-promise';
export declare class TMDBWatchProvidersService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchWatchProviders(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<WatchProviderResponse>;
}
