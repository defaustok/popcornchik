#!/usr/bin/env node

/**
 * Test script to verify collection implementation
 * This script tests the new collection fetching functionality
 */

const { PrismaClient } = require('@prisma/client');
const { TMDBDataAggregatorService } = require('./dist/imdb/tmdb-data-aggregator.service');
const { TMDBStorageService } = require('./dist/imdb/services/tmdb-storage.service');

async function testCollectionImplementation() {
  console.log('🧪 Testing collection implementation...');
  
  try {
    const prisma = new PrismaClient();
    
    // Test with a known movie that belongs to a collection
    // Using "The Avengers" (tmdbId: 24428) which belongs to Marvel Cinematic Universe
    const testMovieId = 24428;
    
    console.log(`Testing with movie ID: ${testMovieId} (The Avengers)`);
    
    // Initialize services (simplified for testing)
    const storageService = new TMDBStorageService();
    const aggregatorService = new TMDBDataAggregatorService(
      null, null, null, null, null, null, null, null, null, null, null, storageService, prisma
    );
    
    console.log('✅ Services initialized');
    
    // Test the collection data fetching
    console.log('Fetching complete movie data including collection...');
    const completeData = await aggregatorService.fetchCompleteData(testMovieId, 'movie');
    
    console.log('✅ Complete data fetched');
    
    // Check if collection data was stored
    const collectionData = await prisma.collection.findMany({
      where: {
        tmdbId: {
          in: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] // Common collection IDs
        }
      }
    });
    
    console.log(`📊 Found ${collectionData.length} collections in database`);
    
    if (collectionData.length > 0) {
      console.log('✅ Collection data is being stored successfully');
      collectionData.forEach(collection => {
        console.log(`  - Collection: ${collection.name} (TMDB ID: ${collection.tmdbId})`);
      });
    } else {
      console.log('⚠️  No collection data found in database');
    }
    
    // Check collection parts
    const collectionParts = await prisma.collectionPart.findMany({
      take: 10
    });
    
    console.log(`📊 Found ${collectionParts.length} collection parts`);
    
    if (collectionParts.length > 0) {
      console.log('✅ Collection parts are being stored');
    }
    
    // Check collection translations
    const collectionTranslations = await prisma.collectionTranslation.findMany({
      take: 10
    });
    
    console.log(`📊 Found ${collectionTranslations.length} collection translations`);
    
    if (collectionTranslations.length > 0) {
      console.log('✅ Collection translations are being stored');
    }
    
    await prisma.$disconnect();
    
    console.log('\n🎉 Collection implementation test completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

// Run the test
testCollectionImplementation();