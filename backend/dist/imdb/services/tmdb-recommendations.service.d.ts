import { MovieRecommendationsResponse, SimilarMovieResponse, TvResultsResponse, TvSimilarShowsResponse } from 'moviedb-promise';
export declare class TMDBRecommendationsService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchRecommendations(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<MovieRecommendationsResponse | TvResultsResponse>;
    fetchSimilar(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<SimilarMovieResponse | TvSimilarShowsResponse>;
}
