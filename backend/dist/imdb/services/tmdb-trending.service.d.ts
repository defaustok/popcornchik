export declare class TMDBTrendingService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    getTrendingMovies(timeWindow?: 'day' | 'week', page?: number, language?: string): Promise<import("moviedb-promise").TrendingResponse>;
    getTrendingTvShows(timeWindow?: 'day' | 'week', page?: number, language?: string): Promise<import("moviedb-promise").TrendingResponse>;
}
