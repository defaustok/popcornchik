import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { PrismaService } from '../../db/prisma.service';
import { TMDBStorageService } from '../services/tmdb-storage.service';
import { TMDBDataAggregatorService } from '../tmdb-data-aggregator.service';
import { AppModule } from '../../app.module';

describe('TMDBStorageService Integration Tests', () => {
  let app: INestApplication;
  let tmdbStorageService: TMDBStorageService;
  let tmdbDataAggregator: TMDBDataAggregatorService;
  let prismaService: PrismaService;
  let testVideoId: number;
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

    tmdbStorageService =
      moduleFixture.get<TMDBStorageService>(TMDBStorageService);
    tmdbDataAggregator = moduleFixture.get<TMDBDataAggregatorService>(
      TMDBDataAggregatorService,
    );
    prismaService = moduleFixture.get<PrismaService>(PrismaService);

    // Create a test user first
    const testUser = await prismaService.user.upsert({
      where: { email: 'test@example.com' },
      update: {},
      create: {
        email: 'test@example.com',
        username: 'testuser',
        password: 'testpassword',
      },
    });
    testUserId = testUser.id;

    // Create a test video
    const testVideo = await prismaService.video.create({
      data: {
        originalTitle: 'Test Video for Credits',
        ownerId: testUserId,
        imdbId: 'tt1234567',
        tmdbId: 12345,
        mediaType: 'movie',
      },
    });
    testVideoId = testVideo.id;
  });

  afterAll(async () => {
    // Clean up test data
    await prismaService.personTranslation.deleteMany({});
    await prismaService.person.deleteMany({});
    await prismaService.videoCrew.deleteMany({});
    await prismaService.videoCast.deleteMany({});
    await prismaService.video.deleteMany({
      where: { id: testVideoId },
    });

    await app.close();
  });

  describe('Credit Storage with Multi-language Support', () => {
    it('should store movie credits with original_name field', async () => {
      console.log('🎬 Testing movie credits storage with original_name...');

      // Use a known movie with rich credits - The Matrix
      const movieId = 603; // The Matrix TMDB ID
      const creditsData = await tmdbDataAggregator.fetchCompleteData(
        movieId,
        'movie',
      );

      expect(creditsData.credits).toBeDefined();
      expect(creditsData.credits['en-US']).toBeDefined();
      expect(creditsData.credits['en-US'].cast).toBeDefined();
      expect(creditsData.credits['en-US'].cast.length).toBeGreaterThan(0);

      console.log('📊 Credits data structure:', {
        languages: Object.keys(creditsData.credits),
        castCount: creditsData.credits['en-US'].cast.length,
        crewCount: creditsData.credits['en-US'].crew.length,
      });

      // Check the first cast member structure
      const firstCastMember = creditsData.credits['en-US'].cast[0];
      console.log('👤 First cast member structure:', {
        id: firstCastMember.id,
        name: firstCastMember.name,
        character: firstCastMember.character,
        hasOriginalName: 'original_name' in firstCastMember,
        originalName: firstCastMember.original_name,
      });

      // Store the credits
      await tmdbStorageService.storeCredits(
        testVideoId,
        creditsData.credits,
        'movie',
      );

      // Verify credits were stored
      const storedCast = await prismaService.videoCast.findMany({
        where: { videoId: testVideoId },
        include: {
          person: {
            include: {
              translations: true,
            },
          },
        },
      });

      const storedCrew = await prismaService.videoCrew.findMany({
        where: { videoId: testVideoId },
        include: {
          person: {
            include: {
              translations: true,
            },
          },
        },
      });

      expect(storedCast.length).toBeGreaterThan(0);
      expect(storedCrew.length).toBeGreaterThan(0);

      console.log('✅ Credits stored successfully:', {
        castCount: storedCast.length,
        crewCount: storedCrew.length,
      });

      // Check if translations were created
      if (
        storedCast.length > 0 &&
        storedCast[0].person.translations.length > 0
      ) {
        const translation = storedCast[0].person.translations[0];
        console.log('🌍 Translation data:', {
          language: translation.language,
          name: translation.name,
          englishName: translation.englishName,
        });

        // Verify that englishName is populated from original_name
        expect(translation.englishName).toBeDefined();
        expect(translation.englishName).not.toBe('');
      }
    }, 30000);

    it('should store TV show credits with original_name field', async () => {
      console.log('📺 Testing TV show credits storage with original_name...');

      // Use a known TV show - Breaking Bad
      const tvId = 1396; // Breaking Bad TMDB ID
      const creditsData = await tmdbDataAggregator.fetchCompleteData(
        tvId,
        'tv',
      );

      expect(creditsData.credits).toBeDefined();
      expect(creditsData.credits['en-US']).toBeDefined();
      expect(creditsData.credits['en-US'].cast).toBeDefined();

      console.log('📊 TV credits data structure:', {
        languages: Object.keys(creditsData.credits),
        castCount: creditsData.credits['en-US'].cast.length,
        crewCount: creditsData.credits['en-US'].crew.length,
      });

      // Check cast member structure
      if (creditsData.credits['en-US'].cast.length > 0) {
        const firstCastMember = creditsData.credits['en-US'].cast[0];
        console.log('👤 TV cast member structure:', {
          id: firstCastMember.id,
          name: firstCastMember.name,
          character: firstCastMember.character,
          hasOriginalName: 'original_name' in firstCastMember,
          originalName: firstCastMember.original_name,
        });
      }

      // Create a new test video for TV show
      const testTVVideo = await prismaService.video.create({
        data: {
          originalTitle: 'Test TV Show for Credits',
          ownerId: testUserId,
          imdbId: 'tt7654321',
          tmdbId: tvId,
          mediaType: 'tv',
        },
      });

      // Store the credits
      await tmdbStorageService.storeCredits(
        testTVVideo.id,
        creditsData.credits,
        'tv',
      );

      // Verify credits were stored
      const storedCast = await prismaService.videoCast.findMany({
        where: { videoId: testTVVideo.id },
        include: {
          person: {
            include: {
              translations: true,
            },
          },
        },
      });

      expect(storedCast.length).toBeGreaterThan(0);
      console.log('✅ TV credits stored successfully:', {
        castCount: storedCast.length,
      });

      // Clean up
      await prismaService.video.delete({ where: { id: testTVVideo.id } });
    }, 30000);

    it('should handle multi-language translations correctly', async () => {
      console.log('🌍 Testing multi-language translations...');

      // Use a movie with known multi-language data
      const movieId = 155; // The Dark Knight
      const creditsData = await tmdbDataAggregator.fetchCompleteData(
        movieId,
        'movie',
      );

      // Create a test video
      const testVideo = await prismaService.video.create({
        data: {
          originalTitle: 'Test Multi-language Video',
          ownerId: testUserId,
          imdbId: 'tt1111111',
          tmdbId: movieId,
          mediaType: 'movie',
        },
      });

      // Store the credits
      await tmdbStorageService.storeCredits(
        testVideo.id,
        creditsData.credits,
        'movie',
      );

      // Check translations for the first cast member
      const storedCast = await prismaService.videoCast.findMany({
        where: { videoId: testVideo.id },
        include: {
          person: {
            include: {
              translations: {
                orderBy: { language: 'asc' },
              },
            },
          },
        },
      });

      expect(storedCast.length).toBeGreaterThan(0);
      const firstPerson = storedCast[0].person;

      console.log('🌐 Multi-language translations:', {
        personName: firstPerson.name,
        translationCount: firstPerson.translations.length,
        languages: firstPerson.translations.map((t) => t.language),
      });

      // Verify each translation has the required fields
      firstPerson.translations.forEach((translation, index) => {
        console.log(`Translation ${index + 1}:`, {
          language: translation.language,
          name: translation.name,
          englishName: translation.englishName,
          biography: translation.biography,
        });

        expect(translation.language).toBeDefined();
        expect(translation.name).toBeDefined();
        expect(translation.englishName).toBeDefined();
      });

      // Clean up
      await prismaService.video.delete({ where: { id: testVideo.id } });
    }, 30000);
  });

  describe('Edge Cases and Error Handling', () => {
    it('should handle empty credits data gracefully', async () => {
      console.log('🧪 Testing empty credits data...');

      const emptyCredits = {
        'en-US': { cast: [], crew: [] },
        'ru-RU': { cast: [], crew: [] },
        'uk-UK': { cast: [], crew: [] },
      };

      // This should not throw an error
      await expect(
        tmdbStorageService.storeCredits(testVideoId, emptyCredits, 'movie'),
      ).resolves.not.toThrow();

      console.log('✅ Empty credits handled gracefully');
    });

    it('should handle missing original_name field', async () => {
      console.log('🧪 Testing missing original_name field...');

      // Create mock credits data without original_name
      const creditsWithoutOriginalName = {
        'en-US': {
          cast: [
            {
              id: 999999,
              name: 'Test Actor',
              character: 'Test Character',
              order: 0,
              // Note: no original_name field
            },
          ],
          crew: [],
        },
      };

      // Create a test video
      const testVideo = await prismaService.video.create({
        data: {
          originalTitle: 'Test Missing Original Name',
          ownerId: testUserId,
          imdbId: 'tt2222222',
          tmdbId: 999999,
          mediaType: 'movie',
        },
      });

      // Store the credits
      await tmdbStorageService.storeCredits(
        testVideo.id,
        creditsWithoutOriginalName,
        'movie',
      );

      // Verify the person was created
      const storedCast = await prismaService.videoCast.findMany({
        where: { videoId: testVideo.id },
        include: {
          person: {
            include: {
              translations: true,
            },
          },
        },
      });

      expect(storedCast.length).toBe(1);
      const translation = storedCast[0].person.translations[0];

      console.log('✅ Missing original_name handled:', {
        englishName: translation.englishName,
        name: translation.name,
      });

      // Clean up
      await prismaService.video.delete({ where: { id: testVideo.id } });
    });

    it('should handle duplicate person entries correctly', async () => {
      console.log('🧪 Testing duplicate person handling...');

      // Use the same person ID in multiple videos
      const personId = 12345;
      const creditsData = {
        'en-US': {
          cast: [
            {
              id: personId,
              name: 'Duplicate Test Actor',
              character: 'Character 1',
              order: 0,
              original_name: 'Duplicate Test Actor Original',
            },
          ],
          crew: [],
        },
      };

      // Create two test videos
      const testVideo1 = await prismaService.video.create({
        data: {
          originalTitle: 'Test Video 1',
          ownerId: testUserId,
          imdbId: 'tt3333333',
          tmdbId: 111111,
          mediaType: 'movie',
        },
      });

      const testVideo2 = await prismaService.video.create({
        data: {
          originalTitle: 'Test Video 2',
          ownerId: testUserId,
          imdbId: 'tt4444444',
          tmdbId: 222222,
          mediaType: 'movie',
        },
      });

      // Store credits for both videos (same person)
      await tmdbStorageService.storeCredits(
        testVideo1.id,
        creditsData,
        'movie',
      );
      await tmdbStorageService.storeCredits(
        testVideo2.id,
        creditsData,
        'movie',
      );

      // Check that only one person was created
      const personCount = await prismaService.person.count({
        where: { tmdbId: personId },
      });

      expect(personCount).toBe(1);

      // Check that both videos have the same person
      const cast1 = await prismaService.videoCast.findMany({
        where: { videoId: testVideo1.id },
        include: { person: true },
      });

      const cast2 = await prismaService.videoCast.findMany({
        where: { videoId: testVideo2.id },
        include: { person: true },
      });

      expect(cast1[0].personId).toBe(cast2[0].personId);

      console.log('✅ Duplicate person handled correctly:', {
        personCount,
        samePersonId: cast1[0].personId === cast2[0].personId,
      });

      // Clean up
      await prismaService.video.delete({ where: { id: testVideo1.id } });
      await prismaService.video.delete({ where: { id: testVideo2.id } });
    });
  });
});
