import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { IMDBService } from '../imdb.service';
import { TMDBDataAggregatorService } from '../tmdb-data-aggregator.service';
import { TMDBCreditsService } from '../services/tmdb-credits.service';
import { TMDBStorageService } from '../services/tmdb-storage.service';
import { AppModule } from '../../app.module';

describe('IMDBService Integration Tests', () => {
  let app: INestApplication;
  let imdbService: IMDBService;
  let prismaService: PrismaService;
  let testUserId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    imdbService = moduleFixture.get<IMDBService>(IMDBService);
    prismaService = moduleFixture.get<PrismaService>(PrismaService);

    // Create a test user
    const testUser = await prismaService.user.create({
      data: {
        email: 'test-integration@example.com',
        password: 'test123',
        name: 'Integration Test User',
      },
    });
    testUserId = testUser.id;
  });

  afterAll(async () => {
    // Clean up test data
    await prismaService.videoTorrentLink.deleteMany({
      where: {
        video: {
          owner: {
            email: 'test-integration@example.com',
          },
        },
      },
    });

    await prismaService.video.deleteMany({
      where: {
        owner: {
          email: 'test-integration@example.com',
        },
      },
    });

    await prismaService.user.delete({
      where: { id: testUserId },
    });

    await app.close();
  });

  describe('Video Creation Workflow', () => {
    it('should create a movie with TMDB enrichment - The Matrix (1999)', async () => {
      const videoData = {
        title: 'The Matrix',
        description:
          'A computer hacker learns about the true nature of reality and his role in the war against its controllers.',
        isPublic: true,
        imdbId: 'tt0133093', // The Matrix
        mediaType: 'movie' as const,
        tmdbId: 603, // TMDB ID for The Matrix
        enableTmdbEnrichment: true,
        magnetLinks: [
          'magnet:?xt=urn:btih:5f2e028186a8be8edf2a8f02b5884e95a3955aac&dn=The.Matrix.1999&tr=http://tracker.example.com',
        ],
      };

      console.log('🎬 Creating video with TMDB enrichment for The Matrix...');

      const video = await imdbService.createVideoWithTMDBEnrichment(
        testUserId,
        videoData.title,
        videoData.description,
        videoData.isPublic,
        videoData.imdbId,
        videoData.magnetLinks,
        videoData.tmdbId,
        videoData.mediaType,
      );

      expect(video).toBeDefined();
      expect(video.id).toBeGreaterThan(0);
      expect(video.imdbId).toBe(videoData.imdbId);
      expect(video.tmdbId).toBe(videoData.tmdbId);
      expect(video.mediaType).toBe(videoData.mediaType);
      expect(video.originalTitle).toBeDefined();

      console.log('✅ Video created successfully:', {
        id: video.id,
        title: video.originalTitle,
        imdbId: video.imdbId,
        tmdbId: video.tmdbId,
        mediaType: video.mediaType,
      });

      // Verify the video was saved in the database
      const savedVideo = await prismaService.video.findUnique({
        where: { id: video.id },
        include: {
          cast: true,
          crew: true,
          torrents: true,
        },
      });

      expect(savedVideo).toBeDefined();
      expect(savedVideo.imdbId).toBe(videoData.imdbId);
      expect(savedVideo.tmdbId).toBe(videoData.tmdbId);
      expect(savedVideo.mediaType).toBe(videoData.mediaType);

      console.log('📊 Video data from database:', {
        originalTitle: savedVideo.originalTitle,
        releaseDate: savedVideo.releaseDate,
        posterPath: savedVideo.posterPath,
        voteAverage: savedVideo.voteAverage,
        castCount: savedVideo.cast.length,
        crewCount: savedVideo.crew.length,
        torrents: savedVideo.torrents.length,
      });
    }, 30000); // 30 second timeout for API calls

    it('should create a TV show with TMDB enrichment - Breaking Bad', async () => {
      const videoData = {
        title: 'Breaking Bad',
        description:
          'A high school chemistry teacher turned methamphetamine manufacturer.',
        isPublic: true,
        imdbId: 'tt0903747', // Breaking Bad
        mediaType: 'tv' as const,
        tmdbId: 1396, // TMDB ID for Breaking Bad
        enableTmdbEnrichment: true,
        magnetLinks: [
          'magnet:?xt=urn:btih:6f2e028186a8be8edf2a8f02b5884e95a3955aac&dn=Breaking.Bad&tr=http://tracker.example.com',
        ],
      };

      console.log('📺 Creating video with TMDB enrichment for Breaking Bad...');

      const video = await imdbService.createVideoWithTMDBEnrichment(
        testUserId,
        videoData.title,
        videoData.description,
        videoData.isPublic,
        videoData.imdbId,
        videoData.magnetLinks,
        videoData.tmdbId,
        videoData.mediaType,
      );

      expect(video).toBeDefined();
      expect(video.id).toBeGreaterThan(0);
      expect(video.imdbId).toBe(videoData.imdbId);
      expect(video.tmdbId).toBe(videoData.tmdbId);
      expect(video.mediaType).toBe(videoData.mediaType);

      console.log('✅ TV show created successfully:', {
        id: video.id,
        title: video.originalTitle,
        imdbId: video.imdbId,
        tmdbId: video.tmdbId,
        mediaType: video.mediaType,
      });

      // Verify the TV show was saved in the database
      const savedVideo = await prismaService.video.findUnique({
        where: { id: video.id },
        include: {
          cast: true,
          crew: true,
        },
      });

      expect(savedVideo).toBeDefined();
      expect(savedVideo.imdbId).toBe(videoData.imdbId);
      expect(savedVideo.tmdbId).toBe(videoData.tmdbId);
      expect(savedVideo.mediaType).toBe(videoData.mediaType);

      console.log('📊 TV show data from database:', {
        originalTitle: savedVideo.originalTitle,
        releaseDate: savedVideo.releaseDate,
        posterPath: savedVideo.posterPath,
        voteAverage: savedVideo.voteAverage,
        castCount: savedVideo.cast.length,
        crewCount: savedVideo.crew.length,
      });
    }, 30000);

    it('should handle video creation without TMDB enrichment', async () => {
      const videoData = {
        title: 'Custom Test Video',
        description: 'A test video without TMDB enrichment.',
        isPublic: false,
        magnetLinks: [
          'magnet:?xt=urn:btih:7f2e028186a8be8edf2a8f02b5884e95a3955aac&dn=Custom.Test.Video&tr=http://tracker.example.com',
        ],
      };

      console.log('🎥 Creating video without TMDB enrichment...');

      const video = await imdbService.createVideoWithTMDBEnrichment(
        testUserId,
        videoData.title,
        videoData.description,
        videoData.isPublic,
        undefined, // No IMDB ID
        videoData.magnetLinks,
        undefined, // No TMDB ID
        undefined, // No media type
      );

      expect(video).toBeDefined();
      expect(video.id).toBeGreaterThan(0);
      expect(video.originalTitle).toBe(videoData.title);
      expect(video.imdbId).toBeNull();
      expect(video.tmdbId).toBeNull();
      expect(video.mediaType).toBeNull();

      console.log('✅ Video created without enrichment:', {
        id: video.id,
        title: video.originalTitle,
        imdbId: video.imdbId,
        tmdbId: video.tmdbId,
        mediaType: video.mediaType,
      });
    });

    it('should handle duplicate IMDB ID error', async () => {
      const videoData = {
        title: 'Duplicate Test Movie',
        description: 'Testing duplicate IMDB ID handling.',
        isPublic: true,
        imdbId: 'tt0133093', // Same as The Matrix test above
        mediaType: 'movie' as const,
        tmdbId: 603,
        enableTmdbEnrichment: true,
        magnetLinks: [],
      };

      console.log('🔄 Testing duplicate IMDB ID handling...');

      await expect(
        imdbService.createVideoWithTMDBEnrichment(
          testUserId,
          videoData.title,
          videoData.description,
          videoData.isPublic,
          videoData.imdbId,
          videoData.magnetLinks,
          videoData.tmdbId,
          videoData.mediaType,
        ),
      ).rejects.toThrow('Video with this IMDB ID already exists');

      console.log('✅ Duplicate IMDB ID correctly rejected');
    });
  });

  describe('TMDB Data Storage Integration', () => {
    it('should store multi-language credits for a movie', async () => {
      const videoData = {
        title: 'Inception',
        description: 'A mind-bending thriller about dreams within dreams.',
        isPublic: true,
        imdbId: 'tt1375666', // Inception
        mediaType: 'movie' as const,
        tmdbId: 27205, // TMDB ID for Inception
        enableTmdbEnrichment: true,
        magnetLinks: [],
      };

      console.log('🎬 Testing multi-language credits storage for Inception...');

      const video = await imdbService.createVideoWithTMDBEnrichment(
        testUserId,
        videoData.title,
        videoData.description,
        videoData.isPublic,
        videoData.imdbId,
        videoData.magnetLinks,
        videoData.tmdbId,
        videoData.mediaType,
      );

      // Check if credits were stored
      const savedVideo = await prismaService.video.findUnique({
        where: { id: video.id },
        include: {
          cast: {
            include: {
              person: {
                include: {
                  translations: true,
                },
              },
            },
          },
          crew: {
            include: {
              person: {
                include: {
                  translations: true,
                },
              },
            },
          },
        },
      });

      expect(savedVideo.cast.length).toBeGreaterThan(0);
      expect(savedVideo.crew.length).toBeGreaterThan(0);

      console.log('📊 Credits stored successfully:', {
        castCount: savedVideo.cast.length,
        crewCount: savedVideo.crew.length,
      });

      // Check for multi-language translations
      const firstCastMember = savedVideo.cast[0];
      if (firstCastMember && firstCastMember.person.translations.length > 0) {
        console.log('🌍 Multi-language translations found:', {
          languages: firstCastMember.person.translations.map((t) => t.language),
        });
      }
    }, 30000);

    it('should handle movie with collection data', async () => {
      const videoData = {
        title: 'The Lord of the Rings: The Fellowship of the Ring',
        description:
          'A young hobbit begins a quest to destroy a powerful ring.',
        isPublic: true,
        imdbId: 'tt0120737', // LOTR Fellowship
        mediaType: 'movie' as const,
        tmdbId: 120, // TMDB ID for LOTR Fellowship
        enableTmdbEnrichment: true,
        magnetLinks: [],
      };

      console.log('🎬 Testing movie with collection data (LOTR)...');

      const video = await imdbService.createVideoWithTMDBEnrichment(
        testUserId,
        videoData.title,
        videoData.description,
        videoData.isPublic,
        videoData.imdbId,
        videoData.magnetLinks,
        videoData.tmdbId,
        videoData.mediaType,
      );

      expect(video).toBeDefined();

      // Check if collection was created/linked
      const savedVideo = await prismaService.video.findUnique({
        where: { id: video.id },
        include: {
          collection: true,
        },
      });

      if (savedVideo.collection) {
        console.log('📚 Collection data stored:', {
          collectionId: savedVideo.collection.id,
          collectionName: savedVideo.collection.name,
          collectionTmdbId: savedVideo.collection.tmdbId,
        });
      } else {
        console.log('ℹ️ No collection data found for this movie');
      }
    }, 30000);
  });

  describe('Error Handling', () => {
    it('should handle invalid TMDB ID gracefully', async () => {
      const videoData = {
        title: 'Invalid TMDB Test',
        description: 'Testing invalid TMDB ID handling.',
        isPublic: true,
        imdbId: 'tt9999999', // Non-existent IMDB ID
        mediaType: 'movie' as const,
        tmdbId: 999999999, // Invalid TMDB ID
        enableTmdbEnrichment: true,
        magnetLinks: [],
      };

      console.log('❌ Testing invalid TMDB ID handling...');

      // This should not throw an error, but should create a video without enrichment
      const video = await imdbService.createVideoWithTMDBEnrichment(
        testUserId,
        videoData.title,
        videoData.description,
        videoData.isPublic,
        videoData.imdbId,
        videoData.magnetLinks,
        videoData.tmdbId,
        videoData.mediaType,
      );

      expect(video).toBeDefined();
      expect(video.imdbId).toBe(videoData.imdbId);
      expect(video.tmdbId).toBe(videoData.tmdbId);
      expect(video.mediaType).toBe(videoData.mediaType);

      console.log('✅ Invalid TMDB ID handled gracefully');
    }, 30000);
  });
});
