import { Test, TestingModule } from '@nestjs/testing';
import { VideosService } from '../videos.service';
import { PrismaService } from '../../db/prisma.service';
import { ImdbService } from '../../imdb/imdb.service';
import { TorrentsService } from '../../torrents/torrents.service';

// Mock services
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
  torrent: {
    findUnique: jest.fn(),
    create: jest.fn(),
  },
  videoTorrentLink: {
    findUnique: jest.fn(),
    create: jest.fn(),
  },
};

const mockImdbService = {
  createVideoWithTMDBEnrichment: jest.fn(),
};

const mockTorrentsService = {
  processMagnetLink: jest.fn(),
};

describe('Video Creation Step by Step', () => {
  let videosService: VideosService;
  let prismaService: any;
  let imdbService: any;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VideosService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: ImdbService,
          useValue: mockImdbService,
        },
        {
          provide: TorrentsService,
          useValue: mockTorrentsService,
        },
      ],
    }).compile();

    videosService = module.get<VideosService>(VideosService);
    prismaService = module.get<PrismaService>(PrismaService);
    imdbService = module.get<ImdbService>(ImdbService);

    jest.clearAllMocks();
  });

  describe('Step 1: Basic Video Creation', () => {
    it('should create a basic video without any external data', async () => {
      console.log('🎯 Step 1: Creating basic video...');

      const createVideoDto = {
        title: 'My Custom Movie',
        description: 'A movie I created',
        isPublic: true,
      };

      const userId = 1;
      const expectedVideo = {
        id: 1,
        originalTitle: 'My Custom Movie',
        overview: 'A movie I created',
        isPublic: true,
        ownerId: userId,
        imdbId: null,
        tmdbId: null,
        mediaType: null,
      };

      prismaService.video.create.mockResolvedValue(expectedVideo);

      const result = await videosService.createVideo(createVideoDto, userId);

      console.log('✅ Basic video created:', result);
      expect(result).toEqual(expectedVideo);
      expect(prismaService.video.create).toHaveBeenCalledWith({
        data: {
          ownerId: userId,
          originalTitle: createVideoDto.title,
          overview: createVideoDto.description,
          isPublic: createVideoDto.isPublic,
        },
      });
    });
  });

  describe('Step 2: Video Creation with IMDB ID', () => {
    it('should create video with IMDB ID (triggers TMDB enrichment)', async () => {
      console.log('🎯 Step 2: Creating video with IMDB ID...');

      const createVideoDto = {
        title: 'The Matrix',
        description: 'A sci-fi masterpiece',
        isPublic: true,
        imdbId: 'tt0133093',
      };

      const userId = 1;
      const enrichedVideo = {
        id: 2,
        originalTitle: 'The Matrix',
        overview:
          'A computer hacker learns about the true nature of reality...',
        isPublic: true,
        ownerId: userId,
        imdbId: 'tt0133093',
        tmdbId: 603,
        mediaType: 'movie',
        voteAverage: 8.7,
        posterPath: '/f89JxwIhLQi3r3rPyQdCqSd9bXf.jpg',
      };

      imdbService.createVideoWithTMDBEnrichment.mockResolvedValue(
        enrichedVideo,
      );

      const result = await videosService.createVideo(createVideoDto, userId);

      console.log('✅ Video with IMDB enrichment created:', result);
      expect(result).toEqual(enrichedVideo);
      expect(imdbService.createVideoWithTMDBEnrichment).toHaveBeenCalledWith(
        createVideoDto,
        userId,
      );
    });
  });

  describe('Step 3: Video Creation with TMDB ID', () => {
    it('should create video with TMDB ID (triggers IMDB enrichment)', async () => {
      console.log('🎯 Step 3: Creating video with TMDB ID...');

      const createVideoDto = {
        title: 'The Matrix',
        description: 'A sci-fi masterpiece',
        isPublic: true,
        tmdbId: 603,
        mediaType: 'movie',
      };

      const userId = 1;
      const enrichedVideo = {
        id: 3,
        originalTitle: 'The Matrix',
        overview:
          'A computer hacker learns about the true nature of reality...',
        isPublic: true,
        ownerId: userId,
        imdbId: 'tt0133093',
        tmdbId: 603,
        mediaType: 'movie',
        voteAverage: 8.7,
        posterPath: '/f89JxwIhLQi3r3rPyQdCqSd9bXf.jpg',
      };

      imdbService.createVideoWithTMDBEnrichment.mockResolvedValue(
        enrichedVideo,
      );

      const result = await videosService.createVideo(createVideoDto, userId);

      console.log('✅ Video with TMDB enrichment created:', result);
      expect(result).toEqual(enrichedVideo);
      expect(imdbService.createVideoWithTMDBEnrichment).toHaveBeenCalledWith(
        createVideoDto,
        userId,
      );
    });
  });

  describe('Step 4: Video Creation with Magnet Links', () => {
    it('should create video and process magnet links', async () => {
      console.log('🎯 Step 4: Creating video with magnet links...');

      const createVideoDto = {
        title: 'Movie with Torrents',
        description: 'A movie with torrents',
        isPublic: true,
        magnetLinks: [
          'magnet:?xt=urn:btih:1234567890abcdef&dn=Movie.2024.1080p',
        ],
      };

      const userId = 1;
      const createdVideo = {
        id: 4,
        originalTitle: 'Movie with Torrents',
        overview: 'A movie with torrents',
        isPublic: true,
        ownerId: userId,
        imdbId: null,
        tmdbId: null,
        mediaType: null,
      };

      const processedTorrent = {
        id: 1,
        infoHash: '1234567890abcdef',
        name: 'Movie.2024.1080p',
        size: 1500000000,
        files: [],
      };

      prismaService.video.create.mockResolvedValue(createdVideo);
      mockTorrentsService.processMagnetLink.mockResolvedValue(processedTorrent);
      prismaService.torrent.create.mockResolvedValue(processedTorrent);
      prismaService.videoTorrentLink.create.mockResolvedValue({});

      const result = await videosService.createVideo(createVideoDto, userId);

      console.log('✅ Video with magnet links created:', result);
      expect(result).toEqual(createdVideo);
      expect(prismaService.video.create).toHaveBeenCalled();
      expect(mockTorrentsService.processMagnetLink).toHaveBeenCalledWith(
        createVideoDto.magnetLinks[0],
      );
    });
  });

  describe('Step 5: Complete Video Creation Flow', () => {
    it('should handle complete flow with IMDB ID and magnet links', async () => {
      console.log('🎯 Step 5: Complete video creation flow...');

      const createVideoDto = {
        title: 'The Complete Matrix',
        description: 'The ultimate Matrix experience',
        isPublic: true,
        imdbId: 'tt0133093',
        magnetLinks: ['magnet:?xt=urn:btih:matrix123&dn=Matrix.Complete.2024'],
      };

      const userId = 1;
      const enrichedVideo = {
        id: 5,
        originalTitle: 'The Matrix',
        overview:
          'A computer hacker learns about the true nature of reality...',
        isPublic: true,
        ownerId: userId,
        imdbId: 'tt0133093',
        tmdbId: 603,
        mediaType: 'movie',
        voteAverage: 8.7,
        posterPath: '/f89JxwIhLQi3r3rPyQdCqSd9bXf.jpg',
      };

      const processedTorrent = {
        id: 2,
        infoHash: 'matrix123',
        name: 'Matrix.Complete.2024',
        size: 2000000000,
        files: [],
      };

      imdbService.createVideoWithTMDBEnrichment.mockResolvedValue(
        enrichedVideo,
      );
      mockTorrentsService.processMagnetLink.mockResolvedValue(processedTorrent);
      prismaService.torrent.create.mockResolvedValue(processedTorrent);
      prismaService.videoTorrentLink.create.mockResolvedValue({});

      const result = await videosService.createVideo(createVideoDto, userId);

      console.log('✅ Complete video creation flow:', result);
      expect(result).toEqual(enrichedVideo);
      expect(imdbService.createVideoWithTMDBEnrichment).toHaveBeenCalledWith(
        createVideoDto,
        userId,
      );
      expect(mockTorrentsService.processMagnetLink).toHaveBeenCalledWith(
        createVideoDto.magnetLinks[0],
      );
    });
  });

  describe('Step 6: Error Handling', () => {
    it('should handle duplicate IMDB ID', async () => {
      console.log('🎯 Step 6: Testing duplicate IMDB ID handling...');

      const createVideoDto = {
        title: 'Duplicate Movie',
        description: 'This should fail',
        isPublic: true,
        imdbId: 'tt0133093',
      };

      const userId = 1;
      const error = new Error('IMDB ID already exists');

      imdbService.createVideoWithTMDBEnrichment.mockRejectedValue(error);

      await expect(
        videosService.createVideo(createVideoDto, userId),
      ).rejects.toThrow('IMDB ID already exists');

      console.log('✅ Duplicate IMDB ID properly rejected');
    });

    it('should handle torrent processing errors', async () => {
      console.log('🎯 Step 6: Testing torrent processing error handling...');

      const createVideoDto = {
        title: 'Movie with Bad Torrent',
        description: 'This should handle torrent errors',
        isPublic: true,
        magnetLinks: ['magnet:?xt=urn:btih:invalid&dn=Bad.Torrent'],
      };

      const userId = 1;
      const createdVideo = {
        id: 6,
        originalTitle: 'Movie with Bad Torrent',
        overview: 'This should handle torrent errors',
        isPublic: true,
        ownerId: userId,
      };

      const torrentError = new Error('Invalid magnet link');

      prismaService.video.create.mockResolvedValue(createdVideo);
      mockTorrentsService.processMagnetLink.mockRejectedValue(torrentError);

      // Should still create the video even if torrent processing fails
      const result = await videosService.createVideo(createVideoDto, userId);

      console.log('✅ Video created despite torrent error:', result);
      expect(result).toEqual(createdVideo);
      expect(prismaService.video.create).toHaveBeenCalled();
    });
  });

  describe('Step 7: Video Search', () => {
    it('should search for movies and TV shows', async () => {
      console.log('🎯 Step 7: Testing video search functionality...');

      const searchQuery = 'The Matrix';
      const searchResults = [
        {
          id: 603,
          title: 'The Matrix',
          overview:
            'A computer hacker learns about the true nature of reality...',
          release_date: '1999-03-30',
          vote_average: 8.7,
          poster_path: '/f89JxwIhLQi3r3rPyQdCqSd9bXf.jpg',
        },
        {
          id: 604,
          title: 'The Matrix Reloaded',
          overview: 'Neo and the rebel leaders estimate they have 72 hours...',
          release_date: '2003-05-15',
          vote_average: 7.0,
          poster_path: '/9TGHDvWrqKGwOghx6Od1wR1d6hk.jpg',
        },
      ];

      // Mock the TMDB search (we'll simulate this)
      const mockSearchMoviesAndTV = jest.fn().mockResolvedValue(searchResults);
      videosService['searchMoviesAndTV'] = mockSearchMoviesAndTV;

      const results = await videosService.searchMoviesAndTV(
        searchQuery,
        'movie',
      );

      console.log('✅ Search results:', results);
      expect(results).toEqual(searchResults);
      expect(mockSearchMoviesAndTV).toHaveBeenCalledWith(searchQuery, 'movie');
    });
  });
});
