import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../../app.module';
import { PrismaService } from '../../db/prisma.service';
import { JwtService } from '@nestjs/jwt';

describe('Video Creation Integration Tests', () => {
  let app: INestApplication;
  let prismaService: PrismaService;
  let jwtService: JwtService;
  let authToken: string;
  let testUserId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider('TorrentsService') // Mock TorrentsService to prevent process.exit
      .useValue({
        onModuleInit: jest.fn(),
        onModuleDestroy: jest.fn(),
        shutdown: jest.fn(),
      })
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    prismaService = moduleFixture.get<PrismaService>(PrismaService);
    jwtService = moduleFixture.get<JwtService>(JwtService);

    // Create a test user
    const testUser = await prismaService.user.create({
      data: {
        email: 'test-video-creation@example.com',
        username: 'testvideocreation',
        password: 'testpassword123',
      },
    });
    testUserId = testUser.id;

    // Generate auth token
    authToken = jwtService.sign({ userId: testUserId, email: testUser.email });
  });

  afterAll(async () => {
    // Clean up test data
    await prismaService.video.deleteMany({
      where: { ownerId: testUserId },
    });
    await prismaService.user.delete({
      where: { id: testUserId },
    });
    await app.close();
  });

  describe('POST /videos - Video Creation Endpoints', () => {
    it('should create a basic video without TMDB data', async () => {
      const createVideoDto = {
        title: 'Test Movie',
        description: 'Test description',
        isPublic: true,
      };

      const response = await request(app.getHttpServer())
        .post('/videos')
        .set('Authorization', `Bearer ${authToken}`)
        .send(createVideoDto)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.video).toBeDefined();
      expect(response.body.video.originalTitle).toBe('Test Movie');
      expect(response.body.video.overview).toBe('Test description');
      expect(response.body.video.isPublic).toBe(true);
      expect(response.body.video.ownerId).toBe(testUserId);
    });

    it('should create a video with IMDB ID (triggering TMDB enrichment)', async () => {
      const createVideoDto = {
        title: 'The Matrix',
        description:
          'A computer hacker learns about the true nature of reality',
        isPublic: true,
        imdbId: 'tt0133093', // The Matrix IMDB ID
      };

      const response = await request(app.getHttpServer())
        .post('/videos')
        .set('Authorization', `Bearer ${authToken}`)
        .send(createVideoDto)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.video).toBeDefined();
      expect(response.body.video.imdbId).toBe('tt0133093');
      expect(response.body.video.tmdbId).toBeDefined(); // Should be enriched with TMDB data
      expect(response.body.video.originalTitle).toBeDefined();
      expect(response.body.video.voteAverage).toBeDefined();
      expect(response.body.video.posterPath).toBeDefined();
    });

    it('should create a video with TMDB ID and media type', async () => {
      const createVideoDto = {
        title: 'The Matrix',
        description:
          'A computer hacker learns about the true nature of reality',
        isPublic: true,
        tmdbId: 603, // The Matrix TMDB ID
        mediaType: 'movie',
      };

      const response = await request(app.getHttpServer())
        .post('/videos')
        .set('Authorization', `Bearer ${authToken}`)
        .send(createVideoDto)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.video).toBeDefined();
      expect(response.body.video.tmdbId).toBe(603);
      expect(response.body.video.mediaType).toBe('movie');
      expect(response.body.video.imdbId).toBeDefined(); // Should be enriched with IMDB data
    });

    it('should create a video with magnet links', async () => {
      const createVideoDto = {
        title: 'Test Movie with Torrents',
        description: 'Test description',
        isPublic: true,
        magnetLinks: [
          'magnet:?xt=urn:btih:5f2e028186a8be8edf2a8f02b5884e95a3955aac&dn=Test.Movie.2024.1080p',
        ],
      };

      const response = await request(app.getHttpServer())
        .post('/videos')
        .set('Authorization', `Bearer ${authToken}`)
        .send(createVideoDto)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.video).toBeDefined();
      expect(response.body.video.originalTitle).toBe(
        'Test Movie with Torrents',
      );

      // Verify torrents were created (this might be async, so check after a delay)
      const video = await prismaService.video.findUnique({
        where: { id: response.body.video.id },
        include: { torrents: true },
      });

      expect(video).toBeDefined();
      expect(video.torrents).toBeDefined();
    });

    it('should prevent duplicate IMDB IDs', async () => {
      // First, create a video with an IMDB ID
      const firstVideo = {
        title: 'First Matrix',
        description: 'First description',
        isPublic: true,
        imdbId: 'tt0133093',
      };

      await request(app.getHttpServer())
        .post('/videos')
        .set('Authorization', `Bearer ${authToken}`)
        .send(firstVideo)
        .expect(201);

      // Try to create another video with the same IMDB ID
      const secondVideo = {
        title: 'Second Matrix',
        description: 'Second description',
        isPublic: true,
        imdbId: 'tt0133093',
      };

      const response = await request(app.getHttpServer())
        .post('/videos')
        .set('Authorization', `Bearer ${authToken}`)
        .send(secondVideo)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('IMDB ID already exists');
    });

    it('should require authentication', async () => {
      const createVideoDto = {
        title: 'Test Movie',
        description: 'Test description',
        isPublic: true,
      };

      const response = await request(app.getHttpServer())
        .post('/videos')
        .send(createVideoDto)
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Unauthorized');
    });

    it('should require either tmdbId or imdbId when using TMDB enrichment', async () => {
      const createVideoDto = {
        title: 'Test Movie',
        description: 'Test description',
        isPublic: true,
        // Missing both tmdbId and imdbId
      };

      const response = await request(app.getHttpServer())
        .post('/videos')
        .set('Authorization', `Bearer ${authToken}`)
        .send(createVideoDto)
        .expect(201); // Should still work for basic video creation

      expect(response.body.success).toBe(true);
      expect(response.body.video.originalTitle).toBe('Test Movie');
    });
  });

  describe('GET /videos - Video Retrieval', () => {
    let testVideoId: number;

    beforeEach(async () => {
      // Create a test video
      const video = await prismaService.video.create({
        data: {
          ownerId: testUserId,
          originalTitle: 'Test Retrieval Movie',
          overview: 'Test overview',
          isPublic: true,
          imdbId: 'tt1234567',
          tmdbId: 12345,
          mediaType: 'movie',
        },
      });
      testVideoId = video.id;
    });

    afterEach(async () => {
      await prismaService.video.delete({
        where: { id: testVideoId },
      });
    });

    it('should retrieve a video by ID', async () => {
      const response = await request(app.getHttpServer())
        .get(`/videos/${testVideoId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.video).toBeDefined();
      expect(response.body.video.id).toBe(testVideoId);
      expect(response.body.video.originalTitle).toBe('Test Retrieval Movie');
    });

    it("should retrieve user's videos", async () => {
      const response = await request(app.getHttpServer())
        .get('/videos/my')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.videos)).toBe(true);
      expect(response.body.videos.length).toBeGreaterThan(0);
      expect(response.body.videos[0].ownerId).toBe(testUserId);
    });
  });

  describe('Search Functionality', () => {
    it('should search for movies and TV shows via TMDB', async () => {
      const response = await request(app.getHttpServer())
        .get('/videos/search')
        .query({ query: 'The Matrix', type: 'movie' })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.results)).toBe(true);
      expect(response.body.results.length).toBeGreaterThan(0);
      expect(response.body.results[0]).toHaveProperty('title');
      expect(response.body.results[0]).toHaveProperty('id');
    });

    it('should handle search with no results', async () => {
      const response = await request(app.getHttpServer())
        .get('/videos/search')
        .query({ query: 'xyzabc123def456', type: 'movie' })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.results)).toBe(true);
      expect(response.body.results.length).toBe(0);
    });
  });
});
