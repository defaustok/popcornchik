import { PrismaService } from '../db/prisma.service';
import { TMDBDataAggregatorService } from './tmdb-data-aggregator.service';
import { TMDBDetailsService } from './services/tmdb-details.service';
import { TMDBCreditsService } from './services/tmdb-credits.service';
import { TMDBStorageService } from './services/tmdb-storage.service';
import { CreditsResponse } from 'moviedb-promise';
import { TMDBFetchResult, TMDBCast, TMDBCrew, TMDBMovieDetails, TMDBTVDetails, TMDBCredits, TMDBMovieSearchResult, TMDBTVSearchResult, TMDBFindResponse } from './types/tmdb.types';
export declare class ImdbService {
    private readonly prisma;
    private readonly tmdbDataAggregator;
    private readonly tmdbDetailsService;
    private readonly tmdbCreditsService;
    private readonly tmdbStorageService;
    constructor(prisma: PrismaService, tmdbDataAggregator: TMDBDataAggregatorService, tmdbDetailsService: TMDBDetailsService, tmdbCreditsService: TMDBCreditsService, tmdbStorageService: TMDBStorageService);
    getMovieDetails(tmdbId: number, language?: string): Promise<TMDBMovieDetails>;
    getMovieCredits(tmdbId: number, language?: string): Promise<CreditsResponse>;
    getTVDetails(tmdbId: number, language?: string): Promise<TMDBTVDetails>;
    getTVCredits(tmdbId: number, language?: string): Promise<CreditsResponse>;
    searchMoviesAndTV(query: string, type?: 'movie' | 'tv' | 'multi', page?: number, includeAdult?: boolean, language?: string): Promise<{
        results: (TMDBMovieSearchResult | TMDBTVSearchResult)[];
        totalPages: number;
        totalResults: number;
        page: number;
    }>;
    findByImdbId(imdbId: string, language?: string): Promise<TMDBFindResponse>;
    getVideoByImdbId(imdbId: string): Promise<({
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
    }) | null>;
    createOrUpdateVideoWithImdb(ownerId: number, imdbId: string, magnetLinks?: string[]): Promise<({
        cast: {
            id: number;
            videoId: number;
            personId: number;
            character: string | null;
            order: number | null;
            castId: number | null;
        }[];
        crew: {
            id: number;
            videoId: number;
            personId: number;
            job: string | null;
            department: string | null;
            creditId: string | null;
        }[];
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
    }) | null>;
    createVideoWithTMDBEnrichment(ownerId: number, originalTitle: string, description?: string, isPublic?: boolean, imdbId?: string, magnetLinks?: string[], tmdbId?: number, mediaType?: 'movie' | 'tv'): Promise<({
        cast: {
            id: number;
            videoId: number;
            personId: number;
            character: string | null;
            order: number | null;
            castId: number | null;
        }[];
        crew: {
            id: number;
            videoId: number;
            personId: number;
            job: string | null;
            department: string | null;
            creditId: string | null;
        }[];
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
    }) | null>;
    private addTorrentLinkWithMetadata;
    private extractInfoHash;
    enrichVideoWithTMDBData(videoId: number, tmdbId: number, mediaType: 'movie' | 'tv', language?: string): Promise<{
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
    }>;
    createOrUpdatePerson(personData: TMDBCast | TMDBCrew): Promise<{
        id: number;
        imdbId: string | null;
        tmdbId: number | null;
        popularity: number | null;
        profilePath: string | null;
        birthday: string | null;
        deathday: string | null;
        birthplace: string | null;
    }>;
    saveVideoCredits(videoId: number, creditsData: TMDBCredits, mediaType?: 'movie' | 'tv'): Promise<void>;
    private imdbCache;
    fetchIMDBData(torrentName: string): Promise<TMDBFetchResult>;
    clearCache(): void;
    getCacheStats(): {
        size: number;
        keys: string[];
    };
}
