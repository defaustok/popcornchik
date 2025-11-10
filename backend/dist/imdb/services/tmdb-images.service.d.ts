import { MovieImagesResponse, TvImagesResponse } from 'moviedb-promise';
export declare class TMDBImagesService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchImages(tmdbId: number, mediaType: 'movie' | 'tv'): Promise<MovieImagesResponse | TvImagesResponse>;
}
