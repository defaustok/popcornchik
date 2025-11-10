import { VideosResponse } from 'moviedb-promise';
export declare class TMDBVideosService {
    private readonly logger;
    private readonly tmdbClient;
    constructor();
    fetchVideos(tmdbId: number, mediaType: 'movie' | 'tv', language?: string): Promise<VideosResponse>;
}
