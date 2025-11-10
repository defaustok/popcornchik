import { MovieReviewsResponse, TvReviewsResponse } from 'moviedb-promise';
export declare class TMDBReviewsService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchReviews(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<MovieReviewsResponse | TvReviewsResponse>;
}
