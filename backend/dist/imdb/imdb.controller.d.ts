import { ImdbService } from './imdb.service';
export declare class ImdbController {
    private readonly imdb;
    constructor(imdb: ImdbService);
    searchInImdb(query: string, type: 'movie' | 'tv' | 'multi', page: string, includeAdult: string, language: string, req: any, res: any): Promise<any>;
    findByImdbId(imdbId: string, language: string, req: any, res: any): Promise<any>;
    getMovieDetails(tmdbId: string, language: string, req: any, res: any): Promise<any>;
    getMovieCredits(tmdbId: string, language: string, req: any, res: any): Promise<any>;
    getTVDetails(tmdbId: string, language: string, req: any, res: any): Promise<any>;
    getTVCredits(tmdbId: string, language: string, req: any, res: any): Promise<any>;
    getTorrentImdbData(identifier: string, res: any): Promise<any>;
    getCacheStats(req: any, res: any): Promise<any>;
    clearCache(req: any, res: any): Promise<any>;
    publicSearchInImdb(query: string, type: 'movie' | 'tv' | 'multi', page: string, includeAdult: string, language: string, req: any, res: any): Promise<any>;
    publicGetMovieDetails(tmdbId: string, language: string, req: any, res: any): Promise<any>;
    publicGetMovieCredits(tmdbId: string, language: string, req: any, res: any): Promise<any>;
    publicGetTVDetails(tmdbId: string, language: string, req: any, res: any): Promise<any>;
    publicGetTVCredits(tmdbId: string, language: string, req: any, res: any): Promise<any>;
    publicFindByImdbId(imdbId: string, language: string, req: any, res: any): Promise<any>;
}
