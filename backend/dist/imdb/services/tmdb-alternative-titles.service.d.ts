import { MovieAlternativeTitlesResponse, ShowAlternativeTitlesResponse } from 'moviedb-promise';
export declare class TMDBAlternativeTitlesService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchAlternativeTitles(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<MovieAlternativeTitlesResponse | ShowAlternativeTitlesResponse>;
}
