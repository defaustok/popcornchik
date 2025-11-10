export declare class TMDBPopularService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    getPopularMovies(page?: number, language?: string): Promise<import("moviedb-promise").PopularMoviesResponse>;
    getPopularTvShows(page?: number, language?: string): Promise<import("moviedb-promise").TvResultsResponse>;
}
