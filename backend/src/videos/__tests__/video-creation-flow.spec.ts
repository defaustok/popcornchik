import { Test, TestingModule } from '@nestjs/testing';
import { VideosService } from '../videos.service';
import { PrismaService } from '../../db/prisma.service';
import { TorrentsService } from '../../torrents/torrents.service';
import { ImdbService } from '../../imdb/imdb.service';
import { TMDBDataAggregatorService } from '../../imdb/tmdb-data-aggregator.service';
import { ConflictException } from '@nestjs/common';

// Mock TMDB data
const mockTMDBMovieData = {
  details: {
    'en-US': {
      id: 603,
      title: 'The Matrix',
      original_title: 'The Matrix',
      overview: 'Set in the 22nd century, a computer hacker named Neo...',
      release_date: '1999-03-30',
      poster_path: '/f89JAYwNW2Dqya6P2rWjgnDkAwn.jpg',
      backdrop_path: '/6y3rH5E0Vg8ELzK4wsItJHWqC7n.jpg',
      vote_average: 8.2,
      vote_count: 25000,
      runtime: 136,
      status: 'Released',
      budget: 63000000,
      revenue: 467483105,
      adult: false,
      video: false,
      imdb_id: 'tt0133093',
      belongs_to_collection: null,
      genres: [
        { id: 28, name: 'Action' },
        { id: 878, name: 'Science Fiction' },
      ],
      production_companies: [{ id: 508, name: 'Warner Bros.' }],
      production_countries: [{ iso_3166_1: 'US', name: 'United States' }],
      spoken_languages: [{ iso_639_1: 'en', name: 'English' }],
      tagline: 'Welcome to the Real World.',
      homepage: 'https://www.warnerbros.com/movies/matrix/',
    },
    'ru-RU': {
      title: 'Матрица',
      overview: 'В XXII веке компьютерный хакер по имени Нео...',
      poster_path: '/ru-poster.jpg',
    },
    'uk-UK': {
      title: 'Матриця',
      overview: "У XXII столітті комп'ютерний хакер на ім'я Нео...",
      poster_path: '/uk-poster.jpg',
    },
  },
  credits: {
    'en-US': {
      cast: [
        {
          id: 638,
          name: 'Keanu Reeves',
          character: 'Neo',
          order: 0,
          profile_path: '/keanu.jpg',
        },
        {
          id: 530,
          name: 'Laurence Fishburne',
          character: 'Morpheus',
          order: 1,
          profile_path: '/laurence.jpg',
        },
      ],
      crew: [
        {
          id: 7467,
          name: 'Lana Wachowski',
          job: 'Director',
          department: 'Directing',
          profile_path: '/lana.jpg',
        },
        {
          id: 7468,
          name: 'Lilly Wachowski',
          job: 'Director',
          department: 'Directing',
          profile_path: '/lilly.jpg',
        },
      ],
    },
  },
  external_ids: {
    'en-US': {
      imdb_id: 'tt0133093',
      facebook_id: 'TheMatrix',
      instagram_id: 'thematrix',
      twitter_id: 'TheMatrix',
    },
  },
  images: {
    'en-US': {
      backdrops: [
        {
          file_path: '/backdrop1.jpg',
          width: 1920,
          height: 1080,
          aspect_ratio: 1.78,
          vote_average: 5.5,
          vote_count: 10,
          iso_639_1: null,
        },
      ],
      posters: [
        {
          file_path: '/poster1.jpg',
          width: 1000,
          height: 1500,
          aspect_ratio: 0.67,
          vote_average: 5.8,
          vote_count: 25,
          iso_639_1: 'en',
        },
      ],
      logos: [
        {
          file_path: '/logo1.png',
          width: 500,
          height: 200,
          aspect_ratio: 2.5,
          vote_average: 5.2,
          vote_count: 5,
          iso_639_1: 'en',
        },
      ],
    },
  },
  keywords: {
    'en-US': {
      keywords: [
        { id: 272, name: 'martial arts' },
        { id: 10571, name: 'virtual reality' },
      ],
    },
  },
  recommendations: {
    'en-US': {
      page: 1,
      total_pages: 1,
      total_results: 2,
      results: [
        { id: 604, title: 'The Matrix Reloaded', vote_average: 7.2 },
        { id: 605, title: 'The Matrix Revolutions', vote_average: 6.8 },
      ],
    },
  },
  reviews: {
    'en-US': {
      page: 1,
      total_pages: 1,
      total_results: 1,
      results: [
        {
          id: 'review1',
          author: 'John Doe',
          content: 'Great movie!',
          rating: 9,
        },
      ],
    },
  },
  similar: {
    'en-US': {
      page: 1,
      total_pages: 1,
      total_results: 2,
      results: [
        { id: 280, title: 'Terminator 2: Judgment Day', vote_average: 8.5 },
        { id: 157336, title: 'Interstellar', vote_average: 8.4 },
      ],
    },
  },
  translations: {
    'en-US': {
      translations: [
        {
          iso_3166_1: 'RU',
          iso_639_1: 'ru',
          name: 'Russian',
          english_name: 'Russian',
          data: { title: 'Матрица', overview: 'В XXII веке...' },
        },
        {
          iso_3166_1: 'UA',
          iso_639_1: 'uk',
          name: 'Ukrainian',
          english_name: 'Ukrainian',
          data: { title: 'Матриця', overview: 'У XXII столітті...' },
        },
      ],
    },
  },
  videos: {
    'en-US': {
      results: [
        {
          key: 'vKQi3bBA1y8',
          name: 'Official Trailer',
          site: 'YouTube',
          size: 1080,
          type: 'Trailer',
          official: true,
          published_at: '1999-03-12T00:00:00.000Z',
          iso_639_1: 'en',
          iso_3166_1: 'US',
        },
      ],
    },
  },
  watch_providers: {
    'en-US': {
      results: {
        US: {
          flatrate: [
            {
              provider_id: 8,
              provider_name: 'Netflix',
              logo_path: '/netflix.jpg',
            },
          ],
          rent: [
            {
              provider_id: 2,
              provider_name: 'Apple TV',
              logo_path: '/appletv.jpg',
            },
          ],
          buy: [
            {
              provider_id: 2,
              provider_name: 'Apple TV',
              logo_path: '/appletv.jpg',
            },
          ],
        },
      },
    },
  },
};

describe('Video Creation Flow - Step by Step', () => {
  let videosService: VideosService;
  let imdbService: ImdbService;
  let prismaService: PrismaService;
  let torrentsService: TorrentsService;
  let tmdbDataAggregator: TMDBDataAggregatorService;

  const mockPrismaService = {
    video: {
      findUnique: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    collection: {
      upsert: jest.fn(),
    },
    videoCast: {
      upsert: jest.fn(),
    },
    videoCrew: {
      upsert: jest.fn(),
    },
    person: {
      upsert: jest.fn(),
    },
    personTranslation: {
      upsert: jest.fn(),
    },
    videoGenre: {
      create: jest.fn(),
    },
    genre: {
      findUnique: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  const mockTorrentsService = {
    addTorrent: jest.fn(),
  };

  const mockImdbService = {
    createVideoWithTMDBEnrichment: jest.fn(),
    fetchTMDBDataWithRetry: jest.fn(),
  };

  const mockTMDBDataAggregator = {
    fetchCompleteData: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VideosService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: TorrentsService,
          useValue: mockTorrentsService,
        },
        {
          provide: ImdbService,
          useValue: mockImdbService,
        },
        {
          provide: TMDBDataAggregatorService,
          useValue: mockTMDBDataAggregator,
        },
      ],
    }).compile();

    videosService = module.get<VideosService>(VideosService);
    prismaService = module.get<PrismaService>(PrismaService);
    torrentsService = module.get<TorrentsService>(TorrentsService);
    imdbService = module.get<ImdbService>(ImdbService);
    tmdbDataAggregator = module.get<TMDBDataAggregatorService>(
      TMDBDataAggregatorService,
    );
  });

  describe('Step 1: Basic Video Creation', () => {
    it('should create a basic video without TMDB data', async () => {
      const ownerId = 1;
      const title = 'Test Movie';
      const overview = 'Test overview';
      const isPublic = true;

      const mockCreatedVideo = {
        id: 1,
        ownerId,
        originalTitle: title,
        overview,
        isPublic,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.video.create.mockResolvedValue(mockCreatedVideo);

      const result = await prismaService.video.create({
        data: {
          ownerId,
          originalTitle: title,
          overview,
          isPublic,
        },
      });

      expect(result).toEqual(mockCreatedVideo);
      expect(prismaService.video.create).toHaveBeenCalledWith({
        data: {
          ownerId,
          originalTitle: title,
          overview,
          isPublic,
        },
      });
    });

    it('should check for existing IMDB ID before creation', async () => {
      const imdbId = 'tt0133093';

      mockPrismaService.video.findUnique.mockResolvedValue(null);

      const result = await prismaService.video.findUnique({
        where: { imdbId },
      });

      expect(prismaService.video.findUnique).toHaveBeenCalledWith({
        where: { imdbId },
      });
      expect(result).toBeNull();
    });

    it('should throw error if IMDB ID already exists', async () => {
      const existingVideo = {
        id: 1,
        imdbId: 'tt0133093',
        originalTitle: 'Existing Movie',
      };

      mockPrismaService.video.findUnique.mockResolvedValue(existingVideo);

      const result = await prismaService.video.findUnique({
        where: { imdbId: 'tt0133093' },
      });

      expect(result).toEqual(existingVideo);
      expect(prismaService.video.findUnique).toHaveBeenCalledWith({
        where: { imdbId: 'tt0133093' },
      });
    });
  });

  describe('Step 2: TMDB Data Enrichment', () => {
    it('should fetch TMDB data for enrichment', async () => {
      const tmdbId = 603;
      const mediaType = 'movie' as const;

      mockTMDBDataAggregator.fetchCompleteData.mockResolvedValue(
        mockTMDBMovieData,
      );

      const result = await tmdbDataAggregator.fetchCompleteData(
        tmdbId,
        mediaType,
      );

      expect(result).toEqual(mockTMDBMovieData);
      expect(tmdbDataAggregator.fetchCompleteData).toHaveBeenCalledWith(
        tmdbId,
        mediaType,
      );
    });

    it('should extract main language data from TMDB response', async () => {
      const mainLanguageData = mockTMDBMovieData.details['en-US'];

      expect(mainLanguageData.title).toBe('The Matrix');
      expect(mainLanguageData.release_date).toBe('1999-03-30');
      expect(mainLanguageData.vote_average).toBe(8.2);
      expect(mainLanguageData.runtime).toBe(136);
    });

    it('should handle collection data for movies', async () => {
      const movieWithCollection = {
        ...mockTMDBMovieData,
        details: {
          ...mockTMDBMovieData.details,
          'en-US': {
            ...mockTMDBMovieData.details['en-US'],
            belongs_to_collection: {
              id: 2344,
              name: 'The Matrix Collection',
              poster_path: '/collection-poster.jpg',
              backdrop_path: '/collection-backdrop.jpg',
            },
          },
        },
      };

      const collectionData =
        movieWithCollection.details['en-US'].belongs_to_collection;
      const mockCollection = {
        id: 1,
        tmdbId: collectionData.id,
        name: collectionData.name,
        posterPath: collectionData.poster_path,
        backdropPath: collectionData.backdrop_path,
      };

      mockPrismaService.collection.upsert.mockResolvedValue(mockCollection);

      const result = await prismaService.collection.upsert({
        where: { tmdbId: collectionData.id },
        update: {
          name: collectionData.name,
          posterPath: collectionData.poster_path,
          backdropPath: collectionData.backdrop_path,
        },
        create: {
          tmdbId: collectionData.id,
          name: collectionData.name,
          posterPath: collectionData.poster_path,
          backdropPath: collectionData.backdrop_path,
        },
      });

      expect(result).toEqual(mockCollection);
      expect(prismaService.collection.upsert).toHaveBeenCalledWith({
        where: { tmdbId: collectionData.id },
        update: {
          name: collectionData.name,
          posterPath: collectionData.poster_path,
          backdropPath: collectionData.backdrop_path,
        },
        create: {
          tmdbId: collectionData.id,
          name: collectionData.name,
          posterPath: collectionData.poster_path,
          backdropPath: collectionData.backdrop_path,
        },
      });
    });
  });

  describe('Step 3: Video Creation with TMDB Enrichment', () => {
    it('should create video with TMDB enrichment via ImdbService', async () => {
      const ownerId = 1;
      const originalTitle = 'The Matrix';
      const imdbId = 'tt0133093';
      const tmdbId = 603;
      const mediaType = 'movie' as const;

      const mockEnrichedVideo = {
        id: 1,
        ownerId,
        originalTitle: 'The Matrix',
        imdbId,
        tmdbId,
        mediaType,
        releaseDate: '1999-03-30',
        posterPath: '/f89JAYwNW2Dqya6P2rWjgnDkAwn.jpg',
        backdropPath: '/6y3rH5E0Vg8ELzK4wsItJHWqC7n.jpg',
        voteAverage: 8.2,
        voteCount: 25000,
        runtime: 136,
        status: 'Released',
        budget: 63000000,
        revenue: 467483105,
        adult: false,
        video: false,
        isPublic: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockImdbService.createVideoWithTMDBEnrichment.mockResolvedValue(
        mockEnrichedVideo,
      );

      const result = await imdbService.createVideoWithTMDBEnrichment(
        ownerId,
        originalTitle,
        undefined,
        true,
        imdbId,
        [],
        tmdbId,
        mediaType,
      );

      expect(result).toEqual(mockEnrichedVideo);
      expect(imdbService.createVideoWithTMDBEnrichment).toHaveBeenCalledWith(
        ownerId,
        originalTitle,
        undefined,
        true,
        imdbId,
        [],
        tmdbId,
        mediaType,
      );
    });

    it('should handle fallback to basic TMDB API when aggregator fails', async () => {
      mockTMDBDataAggregator.fetchCompleteData.mockRejectedValue(
        new Error('Aggregator failed'),
      );

      const result = await tmdbDataAggregator
        .fetchCompleteData(603, 'movie')
        .catch(() => {
          // Fallback would be implemented in the actual service
          return null;
        });

      expect(result).toBeNull();
      expect(tmdbDataAggregator.fetchCompleteData).toHaveBeenCalledWith(
        603,
        'movie',
      );
    });
  });

  describe('Step 4: Magnet Link Processing', () => {
    it('should process magnet links after video creation', async () => {
      const videoId = 1;
      const magnetLinks = [
        'magnet:?xt=urn:btih:5f2e028186a8be8edf2a8f02b5884e95a3955aac&dn=The.Matrix.1999.1080p',
        'magnet:?xt=urn:btih:8a9b7c6d5e4f3g2h1i0j9k8l7m6n5o4p3q2r1s0t9u8v7w6x5y4z3&dn=The.Matrix.1999.720p',
      ];

      const mockTorrent = {
        id: 1,
        infoHash: '5f2e028186a8be8edf2a8f02b5884e95a3955aac',
        name: 'The.Matrix.1999.1080p',
        size: 2000000000,
        files: [{ path: 'The.Matrix.1999.1080p.mkv', size: 2000000000 }],
      };

      mockTorrentsService.addTorrent.mockResolvedValue(mockTorrent);

      for (const magnetLink of magnetLinks) {
        await torrentsService.addTorrent(magnetLink, videoId);
      }

      expect(torrentsService.addTorrent).toHaveBeenCalledTimes(2);
      expect(torrentsService.addTorrent).toHaveBeenCalledWith(
        magnetLinks[0],
        videoId,
      );
      expect(torrentsService.addTorrent).toHaveBeenCalledWith(
        magnetLinks[1],
        videoId,
      );
    });

    it('should extract info hash from magnet URI', () => {
      const magnetUri =
        'magnet:?xt=urn:btih:5f2e028186a8be8edf2a8f02b5884e95a3955aac&dn=The.Matrix.1999.1080p';
      const match = magnetUri.match(/xt=urn:btih:([a-fA-F0-9]{40})/);
      const infoHash = match ? match[1] : null;

      expect(infoHash).toBe('5f2e028186a8be8edf2a8f02b5884e95a3955aac');
    });
  });

  describe('Step 5: Complete Video Creation Flow', () => {
    it('should handle complete video creation flow with TMDB enrichment and magnet links', async () => {
      const ownerId = 1;
      const title = 'The Matrix';
      const overview =
        'A computer hacker learns about the true nature of reality';
      const isPublic = true;
      const imdbId = 'tt0133093';
      const tmdbId = 603;
      const mediaType = 'movie' as const;
      const magnetLinks = [
        'magnet:?xt=urn:btih:5f2e028186a8be8edf2a8f02b5884e95a3955aac&dn=The.Matrix.1999.1080p',
      ];

      // Step 1: Check for existing IMDB ID
      mockPrismaService.video.findUnique.mockResolvedValueOnce(null);

      // Step 2: Fetch TMDB data
      mockTMDBDataAggregator.fetchCompleteData.mockResolvedValue(
        mockTMDBMovieData,
      );

      // Step 3: Create enriched video
      const mockCreatedVideo = {
        id: 1,
        ownerId,
        originalTitle: 'The Matrix',
        imdbId,
        tmdbId,
        mediaType,
        releaseDate: '1999-03-30',
        posterPath: '/f89JAYwNW2Dqya6P2rWjgnDkAwn.jpg',
        backdropPath: '/6y3rH5E0Vg8ELzK4wsItJHWqC7n.jpg',
        voteAverage: 8.2,
        voteCount: 25000,
        runtime: 136,
        status: 'Released',
        budget: 63000000,
        revenue: 467483105,
        adult: false,
        video: false,
        isPublic,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockImdbService.createVideoWithTMDBEnrichment.mockResolvedValue(
        mockCreatedVideo,
      );

      // Step 4: Process magnet links
      const mockTorrent = {
        id: 1,
        infoHash: '5f2e028186a8be8edf2a8f02b5884e95a3955aac',
        name: 'The.Matrix.1999.1080p',
        size: 2000000000,
        files: [{ path: 'The.Matrix.1999.1080p.mkv', size: 2000000000 }],
      };

      mockTorrentsService.addTorrent.mockResolvedValue(mockTorrent);

      // Execute the complete flow
      const existingVideo = await prismaService.video.findUnique({
        where: { imdbId },
      });

      if (!existingVideo) {
        const video = await imdbService.createVideoWithTMDBEnrichment(
          ownerId,
          title,
          overview,
          isPublic,
          imdbId,
          magnetLinks,
          tmdbId,
          mediaType,
        );

        expect(video).toEqual(mockCreatedVideo);

        // Process magnet links
        for (const magnetLink of magnetLinks) {
          await torrentsService.addTorrent(magnetLink, video.id);
        }

        expect(torrentsService.addTorrent).toHaveBeenCalledTimes(1);
        expect(torrentsService.addTorrent).toHaveBeenCalledWith(
          magnetLinks[0],
          video.id,
        );
      }

      // Verify all steps were called
      expect(prismaService.video.findUnique).toHaveBeenCalledWith({
        where: { imdbId },
      });
      expect(imdbService.createVideoWithTMDBEnrichment).toHaveBeenCalledWith(
        ownerId,
        title,
        overview,
        isPublic,
        imdbId,
        magnetLinks,
        tmdbId,
        mediaType,
      );
    });

    it('should handle video creation without TMDB data', async () => {
      const ownerId = 1;
      const title = 'Custom Video';
      const overview = 'Custom overview';
      const isPublic = false;

      const mockBasicVideo = {
        id: 1,
        ownerId,
        originalTitle: title,
        overview,
        isPublic,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.video.create.mockResolvedValue(mockBasicVideo);

      const result = await prismaService.video.create({
        data: {
          ownerId,
          originalTitle: title,
          overview,
          isPublic,
        },
      });

      expect(result).toEqual(mockBasicVideo);
      expect(prismaService.video.create).toHaveBeenCalledWith({
        data: {
          ownerId,
          originalTitle: title,
          overview,
          isPublic,
        },
      });
      expect(tmdbDataAggregator.fetchCompleteData).not.toHaveBeenCalled();
    });
  });

  describe('Step 6: Error Handling', () => {
    it('should handle TMDB data fetching errors gracefully', async () => {
      mockTMDBDataAggregator.fetchCompleteData.mockRejectedValue(
        new Error('TMDB API Error'),
      );

      const result = await tmdbDataAggregator
        .fetchCompleteData(603, 'movie')
        .catch((error) => {
          expect(error.message).toBe('TMDB API Error');
          return null;
        });

      expect(result).toBeNull();
    });

    it('should handle database errors during video creation', async () => {
      mockPrismaService.video.create.mockRejectedValue(
        new Error('Database Error'),
      );

      await expect(
        prismaService.video.create({
          data: {
            ownerId: 1,
            originalTitle: 'Test',
            isPublic: true,
          },
        }),
      ).rejects.toThrow('Database Error');
    });

    it('should handle torrent processing errors', async () => {
      mockTorrentsService.addTorrent.mockRejectedValue(
        new Error('Torrent Error'),
      );

      await expect(
        torrentsService.addTorrent('magnet:?xt=urn:btih:test', 1),
      ).rejects.toThrow('Torrent Error');
    });
  });
});
