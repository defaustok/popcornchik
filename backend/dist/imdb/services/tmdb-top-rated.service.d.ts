export declare class TMDBTopRatedService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    getTopRatedMovies(page?: number, language?: string): Promise<import("moviedb-promise").TopRatedMoviesResponse>;
    getTopRatedTvShows(page?: number, language?: string): Promise<import("moviedb-promise").TvResultsResponse>;
}
