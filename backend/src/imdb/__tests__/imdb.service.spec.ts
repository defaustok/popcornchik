import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../db/prisma.service';
import { TMDBDataAggregatorService } from '../tmdb-data-aggregator.service';
import { TMDBCreditsService } from '../services/tmdb-credits.service';
import { TMDBDetailsService } from '../services/tmdb-details.service';
import { TMDBExternalIdsService } from '../services/tmdb-external-ids.service';
import { TMDBImagesService } from '../services/tmdb-images.service';
import { TMDBKeywordsService } from '../services/tmdb-keywords.service';
import { TMDBRecommendationsService } from '../services/tmdb-recommendations.service';
import { TMDBReviewsService } from '../services/tmdb-reviews.service';
import { TMDBStorageService } from '../services/tmdb-storage.service';
import { TMDBTranslationsService } from '../services/tmdb-translations.service';
import { TMDBVideosService } from '../services/tmdb-videos.service';
import { TMDBWatchProvidersService } from '../services/tmdb-watch-providers.service';
import { getTmdbClient } from '../tmdb-client';
import { ImdbService } from '../imdb.service';
import { ConflictException, NotFoundException } from '@nestjs/common';

describe('ImdbService - Video Creation', () => {
  let service: ImdbService;
  let prismaService: PrismaService;
  let tmdbDataAggregator: TMDBDataAggregatorService;
  let tmdbStorageService: TMDBStorageService;

  const mockPrismaService = {
    video: {
      findUnique: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
    },
    collection: {
      upsert: jest.fn(),
    },
    torrent: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    videoTorrentLink: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  const mockTMDBDataAggregator = {
    fetchCompleteData: jest.fn(),
  };

  const mockTMDBStorageService = {
    storeCompleteData: jest.fn(),
  };

  const mockTMDBClient = {
    movie: jest.fn(),
    tv: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ImdbService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: TMDBDataAggregatorService,
          useValue: mockTMDBDataAggregator,
        },
        {
          provide: getTmdbClient,
          useValue: mockTMDBClient,
        },
        // Mock other dependencies
        {
          provide: TMDBCreditsService,
          useValue: {},
        },
        {
          provide: TMDBDetailsService,
          useValue: {},
        },
        {
          provide: TMDBExternalIdsService,
          useValue: {},
        },
        {
          provide: TMDBImagesService,
          useValue: {},
        },
        {
          provide: TMDBKeywordsService,
          useValue: {},
        },
        {
          provide: TMDBRecommendationsService,
          useValue: {},
        },
        {
          provide: TMDBReviewsService,
          useValue: {},
        },
        {
          provide: TMDBStorageService,
          useValue: mockTMDBStorageService,
        },
        {
          provide: TMDBTranslationsService,
          useValue: {},
        },
        {
          provide: TMDBVideosService,
          useValue: {},
        },
        {
          provide: TMDBWatchProvidersService,
          useValue: {},
        },
        {
          provide: ImdbService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<ImdbService>(ImdbService);
    prismaService = module.get<PrismaService>(PrismaService);
    tmdbDataAggregator = module.get<TMDBDataAggregatorService>(
      TMDBDataAggregatorService,
    );
    tmdbStorageService = module.get<TMDBStorageService>(TMDBStorageService);
  });

  describe('createVideoWithTMDBEnrichment', () => {
    const mockOwnerId = 1;
    const mockOriginalTitle = 'Test Movie';
    const mockDescription = 'Test Description';
    const mockImdbId = 'tt1234567';
    const mockTmdbId = 12345;
    const mockMediaType = 'movie' as const;
    const mockMagnetLinks = ['magnet:?xt=urn:btih:test'];

    it('should throw error if IMDB ID already exists', async () => {
      mockPrismaService.video.findUnique.mockResolvedValue({
        id: 1,
        imdbId: mockImdbId,
      });

      await expect(
        service.createVideoWithTMDBEnrichment(
          mockOwnerId,
          mockOriginalTitle,
          mockDescription,
          true,
          mockImdbId,
          mockMagnetLinks,
          mockTmdbId,
          mockMediaType,
        ),
      ).rejects.toThrow('Video with this IMDB ID already exists');

      expect(mockPrismaService.video.findUnique).toHaveBeenCalledWith({
        where: { imdbId: mockImdbId },
      });
    });

    it('should create video with TMDB enrichment data', async () => {
      const mockCompleteData = {
        details: {
          'en-US': {
            title: 'Enriched Title',
            overview: 'Enriched Overview',
            releaseDate: '2023-01-01',
            posterPath: '/poster.jpg',
            backdropPath: '/backdrop.jpg',
            voteAverage: 8.5,
            voteCount: 1000,
            runtime: 120,
            status: 'Released',
            budget: 1000000,
            revenue: 2000000,
            adult: false,
            video: false,
            imdbId: mockImdbId,
          },
        },
        credits: {
          'en-US': {
            cast: [{ id: 1, name: 'Actor 1' }],
            crew: [{ id: 2, name: 'Director 1', job: 'Director' }],
          },
        },
      };

      mockPrismaService.video.findUnique.mockResolvedValue(null);
      mockTMDBDataAggregator.fetchCompleteData.mockResolvedValue(
        mockCompleteData,
      );
      mockPrismaService.video.create.mockResolvedValue({
        id: 1,
        ownerId: mockOwnerId,
        originalTitle: 'Enriched Title',
        imdbId: mockImdbId,
        tmdbId: mockTmdbId,
        mediaType: mockMediaType,
        releaseDate: '2023-01-01',
        posterPath: '/poster.jpg',
        backdropPath: '/backdrop.jpg',
        voteAverage: 8.5,
        voteCount: 1000,
        runtime: 120,
        status: 'Released',
        budget: 1000000,
        revenue: 2000000,
        adult: false,
        video: false,
      });

      const result = await service.createVideoWithTMDBEnrichment(
        mockOwnerId,
        mockOriginalTitle,
        mockDescription,
        true,
        mockImdbId,
        mockMagnetLinks,
        mockTmdbId,
        mockMediaType,
      );

      expect(mockTMDBDataAggregator.fetchCompleteData).toHaveBeenCalledWith(
        mockTmdbId,
        mockMediaType,
      );
      expect(mockPrismaService.video.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          ownerId: mockOwnerId,
          originalTitle: 'Enriched Title',
          tmdbId: mockTmdbId,
          mediaType: mockMediaType,
          imdbId: mockImdbId,
          releaseDate: '2023-01-01',
          posterPath: '/poster.jpg',
          backdropPath: '/backdrop.jpg',
          voteAverage: 8.5,
          voteCount: 1000,
          runtime: 120,
          status: 'Released',
          budget: 1000000,
          revenue: 2000000,
          adult: false,
          video: false,
        }),
        include: { cast: true, crew: true },
      });
      expect(mockTMDBStorageService.storeCompleteData).toHaveBeenCalledWith(
        mockTmdbId,
        mockMediaType,
        mockCompleteData,
      );
    });

    it('should handle collection data for movies', async () => {
      const mockCompleteData = {
        details: {
          'en-US': {
            title: 'Movie with Collection',
            belongsToCollection: {
              id: 999,
              name: 'Test Collection',
              poster_path: '/collection_poster.jpg',
              backdrop_path: '/collection_backdrop.jpg',
            },
          },
        },
        credits: { 'en-US': { cast: [], crew: [] } },
      };

      const mockCollection = { id: 100, tmdbId: 999, name: 'Test Collection' };

      mockPrismaService.video.findUnique.mockResolvedValue(null);
      mockTMDBDataAggregator.fetchCompleteData.mockResolvedValue(
        mockCompleteData,
      );
      mockPrismaService.collection.upsert.mockResolvedValue(mockCollection);
      mockPrismaService.video.create.mockResolvedValue({ id: 1 });

      await service.createVideoWithTMDBEnrichment(
        mockOwnerId,
        mockOriginalTitle,
        mockDescription,
        true,
        mockImdbId,
        mockMagnetLinks,
        mockTmdbId,
        mockMediaType,
      );

      expect(mockPrismaService.collection.upsert).toHaveBeenCalledWith({
        where: { tmdbId: 999 },
        update: {
          name: 'Test Collection',
          posterPath: '/collection_poster.jpg',
          backdropPath: '/collection_backdrop.jpg',
        },
        create: {
          tmdbId: 999,
          name: 'Test Collection',
          posterPath: '/collection_poster.jpg',
          backdropPath: '/collection_backdrop.jpg',
        },
      });

      expect(mockPrismaService.video.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          collectionId: 100,
        }),
        include: { cast: true, crew: true },
      });
    });

    it('should create video without TMDB data when tmdbId is not provided', async () => {
      mockPrismaService.video.findUnique.mockResolvedValue(null);
      mockPrismaService.video.create.mockResolvedValue({
        id: 1,
        ownerId: mockOwnerId,
        originalTitle: mockOriginalTitle,
        imdbId: mockImdbId,
      });

      const result = await service.createVideoWithTMDBEnrichment(
        mockOwnerId,
        mockOriginalTitle,
        mockDescription,
        true,
        mockImdbId,
        mockMagnetLinks,
        undefined, // No tmdbId
        undefined, // No mediaType
      );

      expect(mockTMDBDataAggregator.fetchCompleteData).not.toHaveBeenCalled();
      expect(mockPrismaService.video.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          ownerId: mockOwnerId,
          originalTitle: mockOriginalTitle,
          imdbId: mockImdbId,
        }),
        include: { cast: true, crew: true },
      });
    });

    it('should handle fallback to basic TMDB API when aggregator fails', async () => {
      const mockMovieDetails = {
        title: 'Fallback Movie',
        releaseDate: '2023-01-01',
        posterPath: '/poster.jpg',
        overview: 'Fallback overview',
      };

      mockPrismaService.video.findUnique.mockResolvedValue(null);
      mockTMDBDataAggregator.fetchCompleteData.mockRejectedValue(
        new Error('Aggregator failed'),
      );

      // Mock the service methods for fallback
      jest
        .spyOn(service, 'getMovieDetails')
        .mockResolvedValue(mockMovieDetails);
      jest
        .spyOn(service, 'getMovieCredits')
        .mockResolvedValue({ cast: [], crew: [] });
      mockPrismaService.video.create.mockResolvedValue({ id: 1 });

      const result = await service.createVideoWithTMDBEnrichment(
        mockOwnerId,
        mockOriginalTitle,
        mockDescription,
        true,
        mockImdbId,
        mockMagnetLinks,
        mockTmdbId,
        mockMediaType,
      );

      expect(mockTMDBDataAggregator.fetchCompleteData).toHaveBeenCalledWith(
        mockTmdbId,
        mockMediaType,
      );
      expect(service.getMovieDetails).toHaveBeenCalledWith(mockTmdbId);
      expect(service.getMovieCredits).toHaveBeenCalledWith(mockTmdbId);
      expect(mockPrismaService.video.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          originalTitle: 'Fallback Movie',
          releaseDate: '2023-01-01',
          posterPath: '/poster.jpg',
        }),
        include: { cast: true, crew: true },
      });
    });

    it('should prioritize enrichedData.imdbId over function parameter', async () => {
      const mockCompleteData = {
        details: {
          'en-US': {
            title: 'Enriched Movie',
            imdbId: 'tt9999999', // Different from function parameter
          },
        },
        credits: { 'en-US': { cast: [], crew: [] } },
      };

      mockPrismaService.video.findUnique.mockResolvedValue(null);
      mockTMDBDataAggregator.fetchCompleteData.mockResolvedValue(
        mockCompleteData,
      );
      mockPrismaService.video.create.mockResolvedValue({ id: 1 });

      await service.createVideoWithTMDBEnrichment(
        mockOwnerId,
        mockOriginalTitle,
        mockDescription,
        true,
        mockImdbId, // This should be overridden
        mockMagnetLinks,
        mockTmdbId,
        mockMediaType,
      );

      expect(mockPrismaService.video.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          imdbId: 'tt9999999', // Should use enriched data
        }),
        include: { cast: true, crew: true },
      });
    });
  });

  describe('Helper Methods', () => {
    describe('extractInfoHash', () => {
      it('should extract info hash from valid magnet URI', () => {
        const magnetUri =
          'magnet:?xt=urn:btih:5f2e028186a8be8edf2a8f02b5884e95a3955aac&dn=test';
        const result = (service as any).extractInfoHash(magnetUri);
        expect(result).toBe('5f2e028186a8be8edf2a8f02b5884e95a3955aac');
      });

      it('should return null for invalid magnet URI', () => {
        const magnetUri = 'magnet:?xt=urn:btih:invalid&dn=test';
        const result = (service as any).extractInfoHash(magnetUri);
        expect(result).toBeNull();
      });

      it('should return null for magnet URI without xt parameter', () => {
        const magnetUri = 'magnet:?dn=test';
        const result = (service as any).extractInfoHash(magnetUri);
        expect(result).toBeNull();
      });
    });
  });
});
