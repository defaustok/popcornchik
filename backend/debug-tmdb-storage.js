const { PrismaClient } = require('./generated/prisma');
const { TMDBDataAggregatorService } = require('./dist/imdb/tmdb-data-aggregator.service');
const { TMDBStorageService } = require('./dist/imdb/services/tmdb-storage.service');

async function debugStorage() {
  const prisma = new PrismaClient();
  
  try {
    // Test with a known movie
    const tmdbId = 120; // The Lord of the Rings
    const mediaType = 'movie';
    
    console.log('Testing TMDB storage for movie ID:', tmdbId);
    
    // Create instances of the services
    const storageService = new TMDBStorageService(prisma);
    
    // Test fetching credits
    const creditsService = require('./dist/imdb/services/tmdb-credits.service').TMDBCreditsService;
    const credits = new creditsService();
    
    console.log('Fetching credits...');
    const creditsData = await credits.fetchMultiLanguageCredits(tmdbId, mediaType);
    
    console.log('Credits data keys:', Object.keys(creditsData));
    console.log('First language credits:', Object.keys(creditsData['en-US']));
    
    // Check the cast structure
    if (creditsData['en-US'] && creditsData['en-US'].cast && creditsData['en-US'].cast.length > 0) {
      const firstCast = creditsData['en-US'].cast[0];
      console.log('First cast member:', JSON.stringify(firstCast, null, 2));
      console.log('Cast member fields:', Object.keys(firstCast));
      
      // Show a few more cast members to see the pattern
      console.log('\n--- Sample cast members ---');
      for (let i = 0; i < Math.min(3, creditsData['en-US'].cast.length); i++) {
        const cast = creditsData['en-US'].cast[i];
        console.log(`Cast ${i + 1}:`, {
          id: cast.id,
          name: cast.name,
          original_name: cast.original_name,
          adult: cast.adult,
          gender: cast.gender,
          known_for_department: cast.known_for_department,
          popularity: cast.popularity,
          profile_path: cast.profile_path,
          character: cast.character,
          credit_id: cast.credit_id,
          order: cast.order
        });
      }
    }
    
    // Test storing credits
    console.log('Testing storage...');
    await storageService.storeCompleteData(tmdbId, mediaType, {
      details: {},
      credits: creditsData,
      alternative_titles: {},
      external_ids: {},
      images: {},
      keywords: {},
      recommendations: {},
      reviews: {},
      similar: {},
      translations: {},
      videos: {},
      watch_providers: {}
    });
    
    console.log('Storage test completed');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

debugStorage();