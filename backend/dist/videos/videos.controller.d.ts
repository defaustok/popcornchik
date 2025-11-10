import { VideosService } from './videos.service';
import { TorrentsService } from '../torrents/torrents.service';
import { ImdbService } from '../imdb/imdb.service';
export declare class VideosController {
    private readonly videos;
    private readonly torrents;
    private readonly imdbService;
    constructor(videos: VideosService, torrents: TorrentsService, imdbService: ImdbService);
    private localizeVideoData;
    list(scope: string, req: any): Promise<({
        genres: ({
            genre: {
                translations: {
                    id: number;
                    name: string;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    genreId: number;
                }[];
            } & {
                id: number;
                tmdbId: number | null;
            };
        } & {
            id: number;
            videoId: number;
            genreId: number;
        })[];
        torrents: {
            id: number;
            createdAt: Date;
            videoId: number;
            torrentId: number;
        }[];
    } & {
        video: boolean | null;
        id: number;
        status: string | null;
        createdAt: Date;
        updatedAt: Date;
        isPublic: boolean;
        ownerId: number;
        imdbId: string | null;
        mediaType: string | null;
        tmdbId: number | null;
        collectionId: number | null;
        adult: boolean | null;
        budget: bigint | null;
        originalTitle: string | null;
        releaseDate: string | null;
        revenue: bigint | null;
        runtime: number | null;
        popularity: number | null;
        voteAverage: number | null;
        voteCount: number | null;
    })[]>;
    create(title: string, description: string, isPublic: boolean, imdbId: string, magnetLinks: string[], tmdbId: number, mediaType: 'movie' | 'tv', req: any, res: any): Promise<any>;
    getTrending(type: 'movie' | 'tv' | 'all', page: string, timeWindow: 'day' | 'week', lang: string, req: any, res: any): Promise<any>;
    getPopular(type: 'movie' | 'tv' | 'all', page: string, lang: string, req: any, res: any): Promise<any>;
    getTopRated(type: 'movie' | 'tv' | 'all', page: string, lang: string, req: any, res: any): Promise<any>;
    searchVideos(query: string, type: 'movie' | 'tv' | 'all', page: string, includeAdult: string, lang: string, req: any, res: any): Promise<any>;
    get(id: string, lang: string, req: any, res: any): Promise<any>;
    addLink(id: string, magnetUri: string, label: string, req: any, res: any): Promise<any>;
    addMultipleLinks(id: string, magnetLinks: string[], req: any, res: any): Promise<any>;
    uploadAndAttach(id: string, file: Express.Multer.File, label: string, req: any, res: any): Promise<any>;
    removeLink(id: string, linkId: string, req: any, res: any): Promise<any>;
    updateVideo(id: string, body: {
        title?: string;
        overview?: string;
        isPublic?: boolean;
    }, req: any, res: any): Promise<any>;
    deleteVideo(id: string, req: any, res: any): Promise<any>;
    upvoteTorrent(linkId: string, req: any, res: any): Promise<any>;
    downvoteTorrent(id: string, torrentId: string, req: any, res: any): Promise<any>;
    getTorrentVotes(linkId: string, req: any, res: any): Promise<any>;
    getSimilar(id: string, page: string, lang: string, req: any, res: any): Promise<any>;
    getRecommendations(id: string, page: string, lang: string, req: any, res: any): Promise<any>;
}
