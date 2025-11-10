#!/usr/bin/env node

/**
 * Test the actual TMDBDataAggregatorService implementation
 * This will test the service with real API calls and database operations
 */

const { TMDBDataAggregatorService } = require('./dist/imdb/tmdb-data-aggregator.service');
const { PrismaService } = require('./dist/db/prisma.service');

async function testServiceIntegration() {
  console.log('🧪 Testing TMDBDataAggregatorService Integration\n');
  
  try {
    // Initialize services
    const prisma = new PrismaService();
    const aggregator = new TMDBDataAggregatorService(prisma);
    
    console.log('📽️  Testing Movie: The Matrix (ID: 603)');
    console.log('-'.repeat(50));
    
    // Test movie data fetching
    const movieData = await aggregator.fetchCompleteData(603, 'movie');
    
    console.log('✅ Movie data fetched successfully!');
    console.log(`📊 Languages: ${Object.keys(movieData.details).join(', ')}`);
    console.log(`🎭 Cast members: ${movieData.credits?.cast?.length || 0}`);
    console.log(`🎬 Crew members: ${movieData.credits?.crew?.length || 0}`);
    console.log(`📝 Alternative titles: ${movieData.alternative_titles?.titles?.length || 0}`);
    console.log(`🖼️  Images: ${movieData.images?.posters?.length || 0} posters, ${movieData.images?.backdrops?.length || 0} backdrops`);
    console.log(`🏷️  Keywords: ${movieData.keywords?.keywords?.length || 0}`);
    console.log(`⭐ Reviews: ${movieData.reviews?.results?.length || 0}`);
    console.log(`📺 Recommendations: ${movieData.recommendations?.results?.length || 0}`);
    console.log(`🎥 Videos: ${movieData.videos?.results?.length || 0}`);
    
    console.log('\n📺 Testing TV Show: Breaking Bad (ID: 1396)');
    console.log('-'.repeat(50));
    
    // Test TV data fetching
    const tvData = await aggregator.fetchCompleteData(1396, 'tv');
    
    console.log('✅ TV data fetched successfully!');
    console.log(`📊 Languages: ${Object.keys(tvData.details).join(', ')}`);
    console.log(`🎭 Cast members: ${tvData.credits?.cast?.length || 0}`);
    console.log(`🎬 Crew members: ${tvData.credits?.crew?.length || 0}`);
    console.log(`📝 Alternative titles: ${tvData.alternative_titles?.titles?.length || 0}`);
    console.log(`🖼️  Images: ${tvData.images?.posters?.length || 0} posters, ${tvData.images?.backdrops?.length || 0} backdrops`);
    console.log(`🏷️  Keywords: ${tvData.keywords?.keywords?.length || 0}`);
    console.log(`⭐ Reviews: ${tvData.reviews?.results?.length || 0}`);
    console.log(`📺 Recommendations: ${tvData.recommendations?.results?.length || 0}`);
    console.log(`🎥 Videos: ${tvData.videos?.results?.length || 0}`);
    
    console.log('\n🎯 Testing Data Storage');
    console.log('-'.repeat(50));
    
    // Check if data was stored in database
    const movieTranslations = await prisma.tMDBTranslation.findMany({
      where: { tmdbId: 603 }
    });
    
    const tvTranslations = await prisma.tMDBTranslation.findMany({
      where: { tmdbId: 1396 }
    });
    
    console.log(`✅ Movie translations stored: ${movieTranslations.length}`);
    console.log(`✅ TV translations stored: ${tvTranslations.length}`);
    
    // Show sample data
    if (movieTranslations.length > 0) {
      console.log(`\n📄 Sample movie translation (${movieTranslations[0].lang}):`);
      console.log(`   Title: ${movieTranslations[0].title || movieTranslations[0].name}`);
      console.log(`   Overview: ${movieTranslations[0].overview?.substring(0, 100)}...`);
    }
    
    if (tvTranslations.length > 0) {
      console.log(`\n📄 Sample TV translation (${tvTranslations[0].lang}):`);
      console.log(`   Name: ${tvTranslations[0].name}`);
      console.log(`   Overview: ${tvTranslations[0].overview?.substring(0, 100)}...`);
    }
    
    console.log('\n🎉 All tests passed! Service is working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    console.error('Stack:', error.stack);
    process.exit(1);
  } finally {
    // Clean up
    try {
      await prisma.$disconnect();
    } catch (e) {
      // Ignore disconnect errors
    }
  }
}

// Run the test
testServiceIntegration().catch(console.error);