const { PrismaClient } = require('@prisma/client');
const { TMDBDataAggregatorService } = require('./dist/imdb/tmdb-data-aggregator.service');

async function testMultiLanguageTMDB() {
  const prisma = new PrismaClient();
  
  try {
    console.log('🚀 Testing multi-language TMDB enrichment with The Matrix...');
    
    // Initialize the service
    const tmdbService = new TMDBDataAggregatorService(prisma);
    
    // The Matrix movie ID (1999)
    const matrixTmdbId = 603;
    const mediaType = 'movie';
    
    console.log(`📽️  Fetching TMDB data for The Matrix (ID: ${matrixTmdbId})...`);
    
    // Fetch multi-language data
    const result = await tmdbService.fetchCompleteData(matrixTmdbId, mediaType);
    
    console.log('✅ Data fetched successfully!');
    console.log(`📊 Languages processed: ${result.languages.join(', ')}`);
    console.log(`🎯 Status: ${result.status}`);
    
    if (result.status === 'success') {
      console.log('\n🔍 Checking stored data by language...');
      
      // Check data for each language
      for (const language of ['en-US', 'ru-RU', 'uk-UK']) {
        console.log(`\n🌐 Language: ${language}`);
        
        // Check persons/credits
        const persons = await prisma.tMDBPerson.findMany({
          where: {
            tmdbId: matrixTmdbId,
            lang: language
          }
        });
        console.log(`  👥 Persons: ${persons.length}`);
        
        // Check translations
        const translations = await prisma.tMDBTranslation.findMany({
          where: {
            tmdbId: matrixTmdbId,
            lang: language
          }
        });
        console.log(`  📝 Translations: ${translations.length}`);
        
        // Check images
        const images = await prisma.tMDBImage.findMany({
          where: {
            tmdbId: matrixTmdbId,
            lang: language
          }
        });
        console.log(`  🖼️  Images: ${images.length}`);
        
        // Check videos
        const videos = await prisma.tMDBVideo.findMany({
          where: {
            tmdbId: matrixTmdbId,
            lang: language
          }
        });
        console.log(`  🎬 Videos: ${videos.length}`);
        
        // Check reviews
        const reviews = await prisma.tMDBReview.findMany({
          where: {
            tmdbId: matrixTmdbId,
            lang: language
          }
        });
        console.log(`  ⭐ Reviews: ${reviews.length}`);
      }
      
      console.log('\n✅ Multi-language TMDB enrichment test completed successfully!');
      console.log('📊 Data is now stored separately for each language instead of single JSON.');
      
    } else {
      console.log('❌ Failed to fetch TMDB data:', result.error);
    }
    
  } catch (error) {
    console.error('❌ Error during test:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Run the test
testMultiLanguageTMDB();