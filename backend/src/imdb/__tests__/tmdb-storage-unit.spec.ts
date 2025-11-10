import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../db/prisma.service';
import { TMDBStorageService } from '../services/tmdb-storage.service';

// Mock PrismaService
const mockPrismaService = {
  video: {
    findUnique: jest.fn(),
    update: jest.fn(),
  },
  videoCast: {
    createMany: jest.fn(),
    deleteMany: jest.fn(),
  },
  videoCrew: {
    createMany: jest.fn(),
    deleteMany: jest.fn(),
  },
  person: {
    upsert: jest.fn(),
  },
  personTranslation: {
    upsert: jest.fn(),
  },
};

describe('TMDBStorageService Unit Tests', () => {
  let tmdbStorageService: TMDBStorageService;
  let prismaService: any;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TMDBStorageService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    tmdbStorageService = module.get<TMDBStorageService>(TMDBStorageService);
    prismaService = module.get<PrismaService>(PrismaService);

    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  describe('storeCompleteData', () => {
    it('should store complete data for existing video', async () => {
      const mockVideo = { id: 1, tmdbId: 603 };
      const mockData = {
        details: {
          'ru-RU': { title: 'Матрица', poster_path: '/ru-poster.jpg' },
          'uk-UK': { title: 'Матриця', poster_path: '/uk-poster.jpg' },
          'en-US': { title: 'The Matrix', poster_path: '/en-poster.jpg' },
        },
        credits: {
          'ru-RU': { cast: [], crew: [] },
          'uk-UK': { cast: [], crew: [] },
          'en-US': { cast: [], crew: [] },
        },
        images: { posters: [], backdrops: [] },
        keywords: { keywords: [] },
        videos: { results: [] },
        translations: { translations: [] },
        alternative_titles: { titles: [] },
        reviews: { results: [] },
        watch_providers: { results: {} },
        external_ids: { imdb_id: 'tt0133093', id: 603 },
        recommendations: {
          results: [],
          page: 1,
          total_pages: 1,
          total_results: 0,
        },
        similar: { results: [], page: 1, total_pages: 1, total_results: 0 },
      };

      // Mock the transaction
      prismaService.$transaction = jest.fn(async (callback) => {
        const mockTx = {
          video: {
            findFirst: jest.fn().mockResolvedValue(mockVideo),
            update: jest.fn().mockResolvedValue(mockVideo),
          },
          person: {
            upsert: jest.fn().mockResolvedValue({ id: 1 }),
          },
          personTranslation: {
            upsert: jest.fn().mockResolvedValue({ id: 1 }),
          },
          videoCast: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
            createMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
          videoCrew: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
            createMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
          videoImage: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
            createMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
          videoKeyword: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
            createMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
          videoVideo: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
            createMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
          videoTranslation: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
            createMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
          videoAlternativeTitle: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
            createMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
          videoReview: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
            createMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
          videoWatchProvider: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
            createMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
        };
        return await callback(mockTx);
      });

      await tmdbStorageService.storeCompleteData(603, 'movie', mockData);

      expect(prismaService.$transaction).toHaveBeenCalledTimes(3); // Once for each language
    });

    it('should handle errors gracefully', async () => {
      const mockData = {
        details: {},
        credits: {},
        images: {},
        keywords: {},
        videos: {},
        translations: {},
        alternative_titles: {},
        reviews: {},
        watch_providers: {},
        external_ids: { id: 603 },
        recommendations: {
          results: [],
          page: 1,
          total_pages: 1,
          total_results: 0,
        },
        similar: { results: [], page: 1, total_pages: 1, total_results: 0 },
      };

      prismaService.$transaction = jest
        .fn()
        .mockRejectedValue(new Error('Database error'));

      await expect(
        tmdbStorageService.storeCompleteData(603, 'movie', mockData),
      ).rejects.toThrow('Database error');
    });
  });
});
