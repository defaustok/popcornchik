import { PrismaService } from '../db/prisma.service';
import { TorrentsService } from '../torrents/torrents.service';
import { ImdbService } from '../imdb/imdb.service';
import { TMDBDataAggregatorService } from '../imdb/tmdb-data-aggregator.service';
export declare class VideosService {
    private readonly prisma;
    private readonly torrentsService;
    private readonly imdbService;
    private readonly tmdbDataAggregator;
    constructor(prisma: PrismaService, torrentsService: TorrentsService, imdbService: ImdbService, tmdbDataAggregator: TMDBDataAggregatorService);
    extractInfoHash(id: string | undefined): string | null;
    private retryWithBackoff;
    private fetchTMDBDataWithRetry;
    createVideo(ownerId: number, title: string, overview?: string, isPublic?: boolean, imdbId?: string, magnetLinks?: string[]): Promise<({
        collection: {
            id: number;
            name: string;
            tmdbId: number;
            posterPath: string | null;
            overview: string | null;
            backdropPath: string | null;
            originalLanguage: string | null;
            originalName: string | null;
        } | null;
        translations: ({
            translation: {
                id: number;
                name: string | null;
                runtime: number | null;
                posterPath: string | null;
                iso6391: string;
                iso31661: string;
                englishName: string | null;
                title: string | null;
                overview: string | null;
                homepage: string | null;
                tagline: string | null;
                backdropPath: string | null;
            };
        } & {
            id: number;
            videoId: number;
            translationId: number;
        })[];
        images: ({
            image: {
                language: string | null;
                id: number;
                voteAverage: number | null;
                voteCount: number | null;
                filePath: string;
                height: number | null;
                width: number | null;
                aspectRatio: number | null;
            };
        } & {
            id: number;
            videoId: number;
            imageId: number;
            imageType: string;
        })[];
        collectionParts: {
            id: number;
            collectionId: number;
            videoId: number;
            orderIndex: number;
        }[];
        owner: {
            id: number;
            name: string | null;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            passwordHash: string;
            role: string;
        };
        alternativeTitles: {
            language: string | null;
            id: number;
            videoId: number;
            title: string;
            type: string | null;
            iso3166: string | null;
        }[];
        cast: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            character: string | null;
            order: number | null;
            castId: number | null;
        })[];
        collections: {
            id: number;
            collectionId: number;
            videoId: number;
        }[];
        companies: ({
            company: {
                id: number;
                name: string;
                imdbId: string | null;
                tmdbId: number | null;
                logoPath: string | null;
                originCountry: string | null;
            };
        } & {
            id: number;
            videoId: number;
            companyId: number;
        })[];
        countries: ({
            country: {
                id: number;
                name: string;
                iso3166: string;
            };
        } & {
            id: number;
            videoId: number;
            countryId: number;
        })[];
        crew: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            job: string | null;
            department: string | null;
            creditId: string | null;
        })[];
        episodes: {
            id: number;
            name: string | null;
            runtime: number | null;
            voteAverage: number | null;
            voteCount: number | null;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            overview: string | null;
            seasonId: number;
            episodeNumber: number;
            stillPath: string | null;
            airDate: string | null;
        }[];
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
        keywords: ({
            keyword: {
                id: number;
                name: string;
                tmdbId: number | null;
            };
        } & {
            id: number;
            videoId: number;
            keywordId: number;
        })[];
        languages: ({
            language: {
                id: number;
                name: string;
                englishName: string | null;
                iso639: string;
            };
        } & {
            id: number;
            videoId: number;
            languageId: number;
        })[];
        networks: ({
            network: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    networkId: number;
                }[];
            } & {
                id: number;
                name: string;
                tmdbId: number;
                homepage: string | null;
                logoPath: string | null;
                originCountry: string | null;
                headquarters: string | null;
            };
        } & {
            id: number;
            videoId: number;
            networkId: number;
        })[];
        releaseDates: {
            country: string;
            id: number;
            releaseDate: string;
            videoId: number;
            type: number | null;
            note: string | null;
        }[];
        reviews: ({
            review: {
                content: string;
                language: string | null;
                id: number;
                createdAt: string | null;
                updatedAt: string | null;
                iso6391: string | null;
                iso31661: string | null;
                author: string;
                url: string | null;
                authorDetails: import("generated/prisma/runtime/library").JsonValue | null;
            };
        } & {
            summary: string | null;
            id: number;
            videoId: number;
            reviewId: number;
            rating: number | null;
        })[];
        seasons: ({
            episodes: {
                id: number;
                name: string | null;
                runtime: number | null;
                voteAverage: number | null;
                voteCount: number | null;
                iso6391: string | null;
                iso31661: string | null;
                videoId: number;
                overview: string | null;
                seasonId: number;
                episodeNumber: number;
                stillPath: string | null;
                airDate: string | null;
            }[];
        } & {
            id: number;
            name: string | null;
            posterPath: string | null;
            videoId: number;
            overview: string | null;
            airDate: string | null;
            seasonNumber: number;
            episodeCount: number | null;
        })[];
        torrents: ({
            torrent: {
                id: number;
                infoHash: string;
                name: string;
                size: bigint;
                status: string | null;
                createdAt: Date;
                updatedAt: Date;
                lastAccessedAt: Date | null;
            };
        } & {
            id: number;
            createdAt: Date;
            videoId: number;
            torrentId: number;
        })[];
        videos: {
            id: number;
            name: string | null;
            size: number | null;
            key: string;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            type: string | null;
            site: string | null;
            official: boolean | null;
            publishedAt: string | null;
        }[];
        watchProviders: ({
            provider: {
                id: number;
                name: string;
                logoPath: string | null;
                providerId: number | null;
            };
        } & {
            country: string;
            id: number;
            videoId: number;
            providerId: number;
            providerType: string;
        })[];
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
    searchMoviesAndTV(query: string, type?: 'movie' | 'tv' | 'multi', page?: number, includeAdult?: boolean, language?: string): Promise<{
        results: (import("../imdb/types/tmdb.types").TMDBMovieSearchResult | import("../imdb/types/tmdb.types").TMDBTVSearchResult)[];
        totalPages: number;
        totalResults: number;
        page: number;
    }>;
    getVideo(id: number): Promise<({
        collection: {
            id: number;
            name: string;
            tmdbId: number;
            posterPath: string | null;
            overview: string | null;
            backdropPath: string | null;
            originalLanguage: string | null;
            originalName: string | null;
        } | null;
        translations: ({
            translation: {
                id: number;
                name: string | null;
                runtime: number | null;
                posterPath: string | null;
                iso6391: string;
                iso31661: string;
                englishName: string | null;
                title: string | null;
                overview: string | null;
                homepage: string | null;
                tagline: string | null;
                backdropPath: string | null;
            };
        } & {
            id: number;
            videoId: number;
            translationId: number;
        })[];
        images: ({
            image: {
                language: string | null;
                id: number;
                voteAverage: number | null;
                voteCount: number | null;
                filePath: string;
                height: number | null;
                width: number | null;
                aspectRatio: number | null;
            };
        } & {
            id: number;
            videoId: number;
            imageId: number;
            imageType: string;
        })[];
        collectionParts: {
            id: number;
            collectionId: number;
            videoId: number;
            orderIndex: number;
        }[];
        owner: {
            id: number;
            name: string | null;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            passwordHash: string;
            role: string;
        };
        alternativeTitles: {
            language: string | null;
            id: number;
            videoId: number;
            title: string;
            type: string | null;
            iso3166: string | null;
        }[];
        cast: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            character: string | null;
            order: number | null;
            castId: number | null;
        })[];
        collections: {
            id: number;
            collectionId: number;
            videoId: number;
        }[];
        companies: ({
            company: {
                id: number;
                name: string;
                imdbId: string | null;
                tmdbId: number | null;
                logoPath: string | null;
                originCountry: string | null;
            };
        } & {
            id: number;
            videoId: number;
            companyId: number;
        })[];
        countries: ({
            country: {
                id: number;
                name: string;
                iso3166: string;
            };
        } & {
            id: number;
            videoId: number;
            countryId: number;
        })[];
        crew: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            job: string | null;
            department: string | null;
            creditId: string | null;
        })[];
        episodes: {
            id: number;
            name: string | null;
            runtime: number | null;
            voteAverage: number | null;
            voteCount: number | null;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            overview: string | null;
            seasonId: number;
            episodeNumber: number;
            stillPath: string | null;
            airDate: string | null;
        }[];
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
        keywords: ({
            keyword: {
                id: number;
                name: string;
                tmdbId: number | null;
            };
        } & {
            id: number;
            videoId: number;
            keywordId: number;
        })[];
        languages: ({
            language: {
                id: number;
                name: string;
                englishName: string | null;
                iso639: string;
            };
        } & {
            id: number;
            videoId: number;
            languageId: number;
        })[];
        networks: ({
            network: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    networkId: number;
                }[];
            } & {
                id: number;
                name: string;
                tmdbId: number;
                homepage: string | null;
                logoPath: string | null;
                originCountry: string | null;
                headquarters: string | null;
            };
        } & {
            id: number;
            videoId: number;
            networkId: number;
        })[];
        releaseDates: {
            country: string;
            id: number;
            releaseDate: string;
            videoId: number;
            type: number | null;
            note: string | null;
        }[];
        reviews: ({
            review: {
                content: string;
                language: string | null;
                id: number;
                createdAt: string | null;
                updatedAt: string | null;
                iso6391: string | null;
                iso31661: string | null;
                author: string;
                url: string | null;
                authorDetails: import("generated/prisma/runtime/library").JsonValue | null;
            };
        } & {
            summary: string | null;
            id: number;
            videoId: number;
            reviewId: number;
            rating: number | null;
        })[];
        seasons: ({
            episodes: {
                id: number;
                name: string | null;
                runtime: number | null;
                voteAverage: number | null;
                voteCount: number | null;
                iso6391: string | null;
                iso31661: string | null;
                videoId: number;
                overview: string | null;
                seasonId: number;
                episodeNumber: number;
                stillPath: string | null;
                airDate: string | null;
            }[];
        } & {
            id: number;
            name: string | null;
            posterPath: string | null;
            videoId: number;
            overview: string | null;
            airDate: string | null;
            seasonNumber: number;
            episodeCount: number | null;
        })[];
        torrents: ({
            torrent: {
                id: number;
                infoHash: string;
                name: string;
                size: bigint;
                status: string | null;
                createdAt: Date;
                updatedAt: Date;
                lastAccessedAt: Date | null;
            };
        } & {
            id: number;
            createdAt: Date;
            videoId: number;
            torrentId: number;
        })[];
        videos: {
            id: number;
            name: string | null;
            size: number | null;
            key: string;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            type: string | null;
            site: string | null;
            official: boolean | null;
            publishedAt: string | null;
        }[];
        watchProviders: ({
            provider: {
                id: number;
                name: string;
                logoPath: string | null;
                providerId: number | null;
            };
        } & {
            country: string;
            id: number;
            videoId: number;
            providerId: number;
            providerType: string;
        })[];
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
    listPublicVideos(): Promise<({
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
    listMyVideos(ownerId: number): Promise<({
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
    addTorrentLinkWithMetadata(videoId: number, magnetUri: string, label?: string): Promise<({
        collection: {
            id: number;
            name: string;
            tmdbId: number;
            posterPath: string | null;
            overview: string | null;
            backdropPath: string | null;
            originalLanguage: string | null;
            originalName: string | null;
        } | null;
        translations: ({
            translation: {
                id: number;
                name: string | null;
                runtime: number | null;
                posterPath: string | null;
                iso6391: string;
                iso31661: string;
                englishName: string | null;
                title: string | null;
                overview: string | null;
                homepage: string | null;
                tagline: string | null;
                backdropPath: string | null;
            };
        } & {
            id: number;
            videoId: number;
            translationId: number;
        })[];
        images: ({
            image: {
                language: string | null;
                id: number;
                voteAverage: number | null;
                voteCount: number | null;
                filePath: string;
                height: number | null;
                width: number | null;
                aspectRatio: number | null;
            };
        } & {
            id: number;
            videoId: number;
            imageId: number;
            imageType: string;
        })[];
        collectionParts: {
            id: number;
            collectionId: number;
            videoId: number;
            orderIndex: number;
        }[];
        owner: {
            id: number;
            name: string | null;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            passwordHash: string;
            role: string;
        };
        alternativeTitles: {
            language: string | null;
            id: number;
            videoId: number;
            title: string;
            type: string | null;
            iso3166: string | null;
        }[];
        cast: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            character: string | null;
            order: number | null;
            castId: number | null;
        })[];
        collections: {
            id: number;
            collectionId: number;
            videoId: number;
        }[];
        companies: ({
            company: {
                id: number;
                name: string;
                imdbId: string | null;
                tmdbId: number | null;
                logoPath: string | null;
                originCountry: string | null;
            };
        } & {
            id: number;
            videoId: number;
            companyId: number;
        })[];
        countries: ({
            country: {
                id: number;
                name: string;
                iso3166: string;
            };
        } & {
            id: number;
            videoId: number;
            countryId: number;
        })[];
        crew: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            job: string | null;
            department: string | null;
            creditId: string | null;
        })[];
        episodes: {
            id: number;
            name: string | null;
            runtime: number | null;
            voteAverage: number | null;
            voteCount: number | null;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            overview: string | null;
            seasonId: number;
            episodeNumber: number;
            stillPath: string | null;
            airDate: string | null;
        }[];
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
        keywords: ({
            keyword: {
                id: number;
                name: string;
                tmdbId: number | null;
            };
        } & {
            id: number;
            videoId: number;
            keywordId: number;
        })[];
        languages: ({
            language: {
                id: number;
                name: string;
                englishName: string | null;
                iso639: string;
            };
        } & {
            id: number;
            videoId: number;
            languageId: number;
        })[];
        networks: ({
            network: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    networkId: number;
                }[];
            } & {
                id: number;
                name: string;
                tmdbId: number;
                homepage: string | null;
                logoPath: string | null;
                originCountry: string | null;
                headquarters: string | null;
            };
        } & {
            id: number;
            videoId: number;
            networkId: number;
        })[];
        releaseDates: {
            country: string;
            id: number;
            releaseDate: string;
            videoId: number;
            type: number | null;
            note: string | null;
        }[];
        reviews: ({
            review: {
                content: string;
                language: string | null;
                id: number;
                createdAt: string | null;
                updatedAt: string | null;
                iso6391: string | null;
                iso31661: string | null;
                author: string;
                url: string | null;
                authorDetails: import("generated/prisma/runtime/library").JsonValue | null;
            };
        } & {
            summary: string | null;
            id: number;
            videoId: number;
            reviewId: number;
            rating: number | null;
        })[];
        seasons: ({
            episodes: {
                id: number;
                name: string | null;
                runtime: number | null;
                voteAverage: number | null;
                voteCount: number | null;
                iso6391: string | null;
                iso31661: string | null;
                videoId: number;
                overview: string | null;
                seasonId: number;
                episodeNumber: number;
                stillPath: string | null;
                airDate: string | null;
            }[];
        } & {
            id: number;
            name: string | null;
            posterPath: string | null;
            videoId: number;
            overview: string | null;
            airDate: string | null;
            seasonNumber: number;
            episodeCount: number | null;
        })[];
        torrents: ({
            torrent: {
                id: number;
                infoHash: string;
                name: string;
                size: bigint;
                status: string | null;
                createdAt: Date;
                updatedAt: Date;
                lastAccessedAt: Date | null;
            };
        } & {
            id: number;
            createdAt: Date;
            videoId: number;
            torrentId: number;
        })[];
        videos: {
            id: number;
            name: string | null;
            size: number | null;
            key: string;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            type: string | null;
            site: string | null;
            official: boolean | null;
            publishedAt: string | null;
        }[];
        watchProviders: ({
            provider: {
                id: number;
                name: string;
                logoPath: string | null;
                providerId: number | null;
            };
        } & {
            country: string;
            id: number;
            videoId: number;
            providerId: number;
            providerType: string;
        })[];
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
    private extractFormat;
    private extractVideoMetadata;
    private parseFrameRate;
    private extractMetadataFromTorrent;
    private extractResolution;
    private extractQuality;
    private extractVideoCodec;
    private extractAudioCodec;
    private extractSubtitles;
    private extractLanguages;
    addTorrentLink(videoId: number, magnetUri: string, label?: string): Promise<({
        collection: {
            id: number;
            name: string;
            tmdbId: number;
            posterPath: string | null;
            overview: string | null;
            backdropPath: string | null;
            originalLanguage: string | null;
            originalName: string | null;
        } | null;
        translations: ({
            translation: {
                id: number;
                name: string | null;
                runtime: number | null;
                posterPath: string | null;
                iso6391: string;
                iso31661: string;
                englishName: string | null;
                title: string | null;
                overview: string | null;
                homepage: string | null;
                tagline: string | null;
                backdropPath: string | null;
            };
        } & {
            id: number;
            videoId: number;
            translationId: number;
        })[];
        images: ({
            image: {
                language: string | null;
                id: number;
                voteAverage: number | null;
                voteCount: number | null;
                filePath: string;
                height: number | null;
                width: number | null;
                aspectRatio: number | null;
            };
        } & {
            id: number;
            videoId: number;
            imageId: number;
            imageType: string;
        })[];
        collectionParts: {
            id: number;
            collectionId: number;
            videoId: number;
            orderIndex: number;
        }[];
        owner: {
            id: number;
            name: string | null;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            passwordHash: string;
            role: string;
        };
        alternativeTitles: {
            language: string | null;
            id: number;
            videoId: number;
            title: string;
            type: string | null;
            iso3166: string | null;
        }[];
        cast: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            character: string | null;
            order: number | null;
            castId: number | null;
        })[];
        collections: {
            id: number;
            collectionId: number;
            videoId: number;
        }[];
        companies: ({
            company: {
                id: number;
                name: string;
                imdbId: string | null;
                tmdbId: number | null;
                logoPath: string | null;
                originCountry: string | null;
            };
        } & {
            id: number;
            videoId: number;
            companyId: number;
        })[];
        countries: ({
            country: {
                id: number;
                name: string;
                iso3166: string;
            };
        } & {
            id: number;
            videoId: number;
            countryId: number;
        })[];
        crew: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            job: string | null;
            department: string | null;
            creditId: string | null;
        })[];
        episodes: {
            id: number;
            name: string | null;
            runtime: number | null;
            voteAverage: number | null;
            voteCount: number | null;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            overview: string | null;
            seasonId: number;
            episodeNumber: number;
            stillPath: string | null;
            airDate: string | null;
        }[];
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
        keywords: ({
            keyword: {
                id: number;
                name: string;
                tmdbId: number | null;
            };
        } & {
            id: number;
            videoId: number;
            keywordId: number;
        })[];
        languages: ({
            language: {
                id: number;
                name: string;
                englishName: string | null;
                iso639: string;
            };
        } & {
            id: number;
            videoId: number;
            languageId: number;
        })[];
        networks: ({
            network: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    networkId: number;
                }[];
            } & {
                id: number;
                name: string;
                tmdbId: number;
                homepage: string | null;
                logoPath: string | null;
                originCountry: string | null;
                headquarters: string | null;
            };
        } & {
            id: number;
            videoId: number;
            networkId: number;
        })[];
        releaseDates: {
            country: string;
            id: number;
            releaseDate: string;
            videoId: number;
            type: number | null;
            note: string | null;
        }[];
        reviews: ({
            review: {
                content: string;
                language: string | null;
                id: number;
                createdAt: string | null;
                updatedAt: string | null;
                iso6391: string | null;
                iso31661: string | null;
                author: string;
                url: string | null;
                authorDetails: import("generated/prisma/runtime/library").JsonValue | null;
            };
        } & {
            summary: string | null;
            id: number;
            videoId: number;
            reviewId: number;
            rating: number | null;
        })[];
        seasons: ({
            episodes: {
                id: number;
                name: string | null;
                runtime: number | null;
                voteAverage: number | null;
                voteCount: number | null;
                iso6391: string | null;
                iso31661: string | null;
                videoId: number;
                overview: string | null;
                seasonId: number;
                episodeNumber: number;
                stillPath: string | null;
                airDate: string | null;
            }[];
        } & {
            id: number;
            name: string | null;
            posterPath: string | null;
            videoId: number;
            overview: string | null;
            airDate: string | null;
            seasonNumber: number;
            episodeCount: number | null;
        })[];
        torrents: ({
            torrent: {
                id: number;
                infoHash: string;
                name: string;
                size: bigint;
                status: string | null;
                createdAt: Date;
                updatedAt: Date;
                lastAccessedAt: Date | null;
            };
        } & {
            id: number;
            createdAt: Date;
            videoId: number;
            torrentId: number;
        })[];
        videos: {
            id: number;
            name: string | null;
            size: number | null;
            key: string;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            type: string | null;
            site: string | null;
            official: boolean | null;
            publishedAt: string | null;
        }[];
        watchProviders: ({
            provider: {
                id: number;
                name: string;
                logoPath: string | null;
                providerId: number | null;
            };
        } & {
            country: string;
            id: number;
            videoId: number;
            providerId: number;
            providerType: string;
        })[];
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
    removeTorrentLink(videoId: number, linkId: number): Promise<({
        collection: {
            id: number;
            name: string;
            tmdbId: number;
            posterPath: string | null;
            overview: string | null;
            backdropPath: string | null;
            originalLanguage: string | null;
            originalName: string | null;
        } | null;
        translations: ({
            translation: {
                id: number;
                name: string | null;
                runtime: number | null;
                posterPath: string | null;
                iso6391: string;
                iso31661: string;
                englishName: string | null;
                title: string | null;
                overview: string | null;
                homepage: string | null;
                tagline: string | null;
                backdropPath: string | null;
            };
        } & {
            id: number;
            videoId: number;
            translationId: number;
        })[];
        images: ({
            image: {
                language: string | null;
                id: number;
                voteAverage: number | null;
                voteCount: number | null;
                filePath: string;
                height: number | null;
                width: number | null;
                aspectRatio: number | null;
            };
        } & {
            id: number;
            videoId: number;
            imageId: number;
            imageType: string;
        })[];
        collectionParts: {
            id: number;
            collectionId: number;
            videoId: number;
            orderIndex: number;
        }[];
        owner: {
            id: number;
            name: string | null;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            passwordHash: string;
            role: string;
        };
        alternativeTitles: {
            language: string | null;
            id: number;
            videoId: number;
            title: string;
            type: string | null;
            iso3166: string | null;
        }[];
        cast: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            character: string | null;
            order: number | null;
            castId: number | null;
        })[];
        collections: {
            id: number;
            collectionId: number;
            videoId: number;
        }[];
        companies: ({
            company: {
                id: number;
                name: string;
                imdbId: string | null;
                tmdbId: number | null;
                logoPath: string | null;
                originCountry: string | null;
            };
        } & {
            id: number;
            videoId: number;
            companyId: number;
        })[];
        countries: ({
            country: {
                id: number;
                name: string;
                iso3166: string;
            };
        } & {
            id: number;
            videoId: number;
            countryId: number;
        })[];
        crew: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            job: string | null;
            department: string | null;
            creditId: string | null;
        })[];
        episodes: {
            id: number;
            name: string | null;
            runtime: number | null;
            voteAverage: number | null;
            voteCount: number | null;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            overview: string | null;
            seasonId: number;
            episodeNumber: number;
            stillPath: string | null;
            airDate: string | null;
        }[];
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
        keywords: ({
            keyword: {
                id: number;
                name: string;
                tmdbId: number | null;
            };
        } & {
            id: number;
            videoId: number;
            keywordId: number;
        })[];
        languages: ({
            language: {
                id: number;
                name: string;
                englishName: string | null;
                iso639: string;
            };
        } & {
            id: number;
            videoId: number;
            languageId: number;
        })[];
        networks: ({
            network: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    networkId: number;
                }[];
            } & {
                id: number;
                name: string;
                tmdbId: number;
                homepage: string | null;
                logoPath: string | null;
                originCountry: string | null;
                headquarters: string | null;
            };
        } & {
            id: number;
            videoId: number;
            networkId: number;
        })[];
        releaseDates: {
            country: string;
            id: number;
            releaseDate: string;
            videoId: number;
            type: number | null;
            note: string | null;
        }[];
        reviews: ({
            review: {
                content: string;
                language: string | null;
                id: number;
                createdAt: string | null;
                updatedAt: string | null;
                iso6391: string | null;
                iso31661: string | null;
                author: string;
                url: string | null;
                authorDetails: import("generated/prisma/runtime/library").JsonValue | null;
            };
        } & {
            summary: string | null;
            id: number;
            videoId: number;
            reviewId: number;
            rating: number | null;
        })[];
        seasons: ({
            episodes: {
                id: number;
                name: string | null;
                runtime: number | null;
                voteAverage: number | null;
                voteCount: number | null;
                iso6391: string | null;
                iso31661: string | null;
                videoId: number;
                overview: string | null;
                seasonId: number;
                episodeNumber: number;
                stillPath: string | null;
                airDate: string | null;
            }[];
        } & {
            id: number;
            name: string | null;
            posterPath: string | null;
            videoId: number;
            overview: string | null;
            airDate: string | null;
            seasonNumber: number;
            episodeCount: number | null;
        })[];
        torrents: ({
            torrent: {
                id: number;
                infoHash: string;
                name: string;
                size: bigint;
                status: string | null;
                createdAt: Date;
                updatedAt: Date;
                lastAccessedAt: Date | null;
            };
        } & {
            id: number;
            createdAt: Date;
            videoId: number;
            torrentId: number;
        })[];
        videos: {
            id: number;
            name: string | null;
            size: number | null;
            key: string;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            type: string | null;
            site: string | null;
            official: boolean | null;
            publishedAt: string | null;
        }[];
        watchProviders: ({
            provider: {
                id: number;
                name: string;
                logoPath: string | null;
                providerId: number | null;
            };
        } & {
            country: string;
            id: number;
            videoId: number;
            providerId: number;
            providerType: string;
        })[];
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
    updateVideo(videoId: number, ownerId: number, data: {
        title?: string;
        overview?: string;
        isPublic?: boolean;
    }): Promise<{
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
    }>;
    deleteVideo(videoId: number, ownerId: number): Promise<{
        success: boolean;
    }>;
    addTorrentsToExistingVideo(videoId: number, ownerId: number, magnetLinks: string[]): Promise<({
        collection: {
            id: number;
            name: string;
            tmdbId: number;
            posterPath: string | null;
            overview: string | null;
            backdropPath: string | null;
            originalLanguage: string | null;
            originalName: string | null;
        } | null;
        translations: ({
            translation: {
                id: number;
                name: string | null;
                runtime: number | null;
                posterPath: string | null;
                iso6391: string;
                iso31661: string;
                englishName: string | null;
                title: string | null;
                overview: string | null;
                homepage: string | null;
                tagline: string | null;
                backdropPath: string | null;
            };
        } & {
            id: number;
            videoId: number;
            translationId: number;
        })[];
        images: ({
            image: {
                language: string | null;
                id: number;
                voteAverage: number | null;
                voteCount: number | null;
                filePath: string;
                height: number | null;
                width: number | null;
                aspectRatio: number | null;
            };
        } & {
            id: number;
            videoId: number;
            imageId: number;
            imageType: string;
        })[];
        collectionParts: {
            id: number;
            collectionId: number;
            videoId: number;
            orderIndex: number;
        }[];
        owner: {
            id: number;
            name: string | null;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            passwordHash: string;
            role: string;
        };
        alternativeTitles: {
            language: string | null;
            id: number;
            videoId: number;
            title: string;
            type: string | null;
            iso3166: string | null;
        }[];
        cast: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            character: string | null;
            order: number | null;
            castId: number | null;
        })[];
        collections: {
            id: number;
            collectionId: number;
            videoId: number;
        }[];
        companies: ({
            company: {
                id: number;
                name: string;
                imdbId: string | null;
                tmdbId: number | null;
                logoPath: string | null;
                originCountry: string | null;
            };
        } & {
            id: number;
            videoId: number;
            companyId: number;
        })[];
        countries: ({
            country: {
                id: number;
                name: string;
                iso3166: string;
            };
        } & {
            id: number;
            videoId: number;
            countryId: number;
        })[];
        crew: ({
            person: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    personId: number;
                    biography: string | null;
                }[];
            } & {
                id: number;
                imdbId: string | null;
                tmdbId: number | null;
                popularity: number | null;
                profilePath: string | null;
                birthday: string | null;
                deathday: string | null;
                birthplace: string | null;
            };
        } & {
            id: number;
            videoId: number;
            personId: number;
            job: string | null;
            department: string | null;
            creditId: string | null;
        })[];
        episodes: {
            id: number;
            name: string | null;
            runtime: number | null;
            voteAverage: number | null;
            voteCount: number | null;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            overview: string | null;
            seasonId: number;
            episodeNumber: number;
            stillPath: string | null;
            airDate: string | null;
        }[];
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
        keywords: ({
            keyword: {
                id: number;
                name: string;
                tmdbId: number | null;
            };
        } & {
            id: number;
            videoId: number;
            keywordId: number;
        })[];
        languages: ({
            language: {
                id: number;
                name: string;
                englishName: string | null;
                iso639: string;
            };
        } & {
            id: number;
            videoId: number;
            languageId: number;
        })[];
        networks: ({
            network: {
                translations: {
                    id: number;
                    name: string | null;
                    iso6391: string;
                    iso31661: string;
                    englishName: string | null;
                    homepage: string | null;
                    networkId: number;
                }[];
            } & {
                id: number;
                name: string;
                tmdbId: number;
                homepage: string | null;
                logoPath: string | null;
                originCountry: string | null;
                headquarters: string | null;
            };
        } & {
            id: number;
            videoId: number;
            networkId: number;
        })[];
        releaseDates: {
            country: string;
            id: number;
            releaseDate: string;
            videoId: number;
            type: number | null;
            note: string | null;
        }[];
        reviews: ({
            review: {
                content: string;
                language: string | null;
                id: number;
                createdAt: string | null;
                updatedAt: string | null;
                iso6391: string | null;
                iso31661: string | null;
                author: string;
                url: string | null;
                authorDetails: import("generated/prisma/runtime/library").JsonValue | null;
            };
        } & {
            summary: string | null;
            id: number;
            videoId: number;
            reviewId: number;
            rating: number | null;
        })[];
        seasons: ({
            episodes: {
                id: number;
                name: string | null;
                runtime: number | null;
                voteAverage: number | null;
                voteCount: number | null;
                iso6391: string | null;
                iso31661: string | null;
                videoId: number;
                overview: string | null;
                seasonId: number;
                episodeNumber: number;
                stillPath: string | null;
                airDate: string | null;
            }[];
        } & {
            id: number;
            name: string | null;
            posterPath: string | null;
            videoId: number;
            overview: string | null;
            airDate: string | null;
            seasonNumber: number;
            episodeCount: number | null;
        })[];
        torrents: ({
            torrent: {
                id: number;
                infoHash: string;
                name: string;
                size: bigint;
                status: string | null;
                createdAt: Date;
                updatedAt: Date;
                lastAccessedAt: Date | null;
            };
        } & {
            id: number;
            createdAt: Date;
            videoId: number;
            torrentId: number;
        })[];
        videos: {
            id: number;
            name: string | null;
            size: number | null;
            key: string;
            iso6391: string | null;
            iso31661: string | null;
            videoId: number;
            type: string | null;
            site: string | null;
            official: boolean | null;
            publishedAt: string | null;
        }[];
        watchProviders: ({
            provider: {
                id: number;
                name: string;
                logoPath: string | null;
                providerId: number | null;
            };
        } & {
            country: string;
            id: number;
            videoId: number;
            providerId: number;
            providerType: string;
        })[];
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
    private torrentVotes;
    upvoteTorrent(torrentLinkId: number): Promise<{
        id: number;
        upvotes: number;
        downvotes: number;
        score: number;
    }>;
    downvoteTorrent(torrentLinkId: number): Promise<{
        id: number;
        upvotes: number;
        downvotes: number;
        score: number;
    }>;
    getTorrentVotes(torrentLinkId: number): Promise<{
        id: number;
        upvotes: number;
        downvotes: number;
        score: number;
    }>;
    getTMDBTranslation(tmdbId: number, language: string): Promise<any>;
}
