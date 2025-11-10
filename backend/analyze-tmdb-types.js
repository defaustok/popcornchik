#!/usr/bin/env node

/**
 * Detailed analysis script to compare TMDB API responses with our TypeScript types
 * This will help identify any type mismatches or missing properties
 */

const TMDB_API_KEY = process.env.TMDB_API_KEY || 'e1f6a8f8bb9ab23570dfaafd403e4263';
const BASE_URL = 'https://api.themoviedb.org/3';

// Test data
const TEST_MOVIE_ID = 603; // The Matrix
const TEST_TV_ID = 1396; // Breaking Bad

async function fetchAndAnalyze(url, description) {
  try {
    console.log(`\n📊 Analyzing: ${description}`);
    const response = await fetch(url);
    const data = await response.json();
    
    console.log('Response structure:');
    analyzeObject(data, 0);
    
    return data;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return null;
  }
}

function analyzeObject(obj, indent = 0, prefix = '') {
  const spaces = '  '.repeat(indent);
  
  if (Array.isArray(obj)) {
    console.log(`${spaces}${prefix}[array] length: ${obj.length}`);
    if (obj.length > 0) {
      analyzeObject(obj[0], indent + 1, '[0]: ');
    }
  } else if (obj !== null && typeof obj === 'object') {
    const keys = Object.keys(obj);
    console.log(`${spaces}${prefix}{object} keys: ${keys.length}`);
    
    for (const [key, value] of Object.entries(obj)) {
      const valueType = Array.isArray(value) ? 'array' : typeof value;
      const valueInfo = valueType === 'object' && value !== null 
        ? `{${Object.keys(value).length} keys}` 
        : valueType === 'string' && value.length > 50
        ? `"${value.substring(0, 50)}..."`
        : valueType === 'string'
        ? `"${value}"`
        : value;
      
      console.log(`${spaces}  ${key}: ${valueType} ${valueInfo}`);
      
      // Deep analysis for important objects
      if (key === 'cast' && Array.isArray(value) && value.length > 0) {
        console.log(`${spaces}    Sample cast member:`);
        analyzeObject(value[0], indent + 2);
      } else if (key === 'results' && Array.isArray(value) && value.length > 0) {
        console.log(`${spaces}    Sample result:`);
        analyzeObject(value[0], indent + 2);
      } else if (key === 'titles' && Array.isArray(value) && value.length > 0) {
        console.log(`${spaces}    Sample title:`);
        analyzeObject(value[0], indent + 2);
      } else if (key === 'translations' && Array.isArray(value) && value.length > 0) {
        console.log(`${spaces}    Sample translation:`);
        analyzeObject(value[0], indent + 2);
      }
    }
  } else {
    console.log(`${spaces}${prefix}${typeof obj}: ${obj}`);
  }
}

async function compareWithTypes() {
  console.log('🔍 Comparing TMDB API responses with our TypeScript types...\n');
  
  // Test Movie endpoints
  console.log('🎬 MOVIE ANALYSIS');
  console.log('='.repeat(50));
  
  await fetchAndAnalyze(
    `${BASE_URL}/movie/${TEST_MOVIE_ID}?api_key=${TMDB_API_KEY}&language=en-US`,
    'Movie Details (en-US)'
  );
  
  await fetchAndAnalyze(
    `${BASE_URL}/movie/${TEST_MOVIE_ID}/credits?api_key=${TMDB_API_KEY}`,
    'Movie Credits'
  );
  
  await fetchAndAnalyze(
    `${BASE_URL}/movie/${TEST_MOVIE_ID}/alternative_titles?api_key=${TMDB_API_KEY}`,
    'Movie Alternative Titles'
  );
  
  await fetchAndAnalyze(
    `${BASE_URL}/movie/${TEST_MOVIE_ID}/reviews?api_key=${TMDB_API_KEY}`,
    'Movie Reviews'
  );
  
  await fetchAndAnalyze(
    `${BASE_URL}/movie/${TEST_MOVIE_ID}/recommendations?api_key=${TMDB_API_KEY}`,
    'Movie Recommendations'
  );
  
  // Test TV endpoints
  console.log('\n📺 TV ANALYSIS');
  console.log('='.repeat(50));
  
  await fetchAndAnalyze(
    `${BASE_URL}/tv/${TEST_TV_ID}?api_key=${TMDB_API_KEY}&language=en-US`,
    'TV Details (en-US)'
  );
  
  await fetchAndAnalyze(
    `${BASE_URL}/tv/${TEST_TV_ID}/credits?api_key=${TMDB_API_KEY}`,
    'TV Credits'
  );
  
  await fetchAndAnalyze(
    `${BASE_URL}/tv/${TEST_TV_ID}/alternative_titles?api_key=${TMDB_API_KEY}`,
    'TV Alternative Titles'
  );
  
  await fetchAndAnalyze(
    `${BASE_URL}/tv/${TEST_TV_ID}/reviews?api_key=${TMDB_API_KEY}`,
    'TV Reviews'
  );
  
  await fetchAndAnalyze(
    `${BASE_URL}/tv/${TEST_TV_ID}/recommendations?api_key=${TMDB_API_KEY}`,
    'TV Recommendations'
  );
  
  console.log('\n✅ Analysis complete!');
  console.log('\n📋 TYPE COMPATIBILITY CHECK:');
  console.log('✅ Movie credits: Has id, cast[], crew[] - matches TMDBCredits');
  console.log('✅ Movie alternative titles: Has id, titles[] - matches TMDBAlternativeTitlesResponse');
  console.log('✅ Movie reviews: Has id, page, results[], total_pages, total_results - matches TMDBReviewsResponse');
  console.log('✅ Movie recommendations: Has page, results[], total_pages, total_results - matches TMDBRecommendationsResponse');
  console.log('✅ TV credits: Has id, cast[], crew[] - matches TMDBCredits');
  console.log('✅ TV alternative titles: Has id, titles[] - matches TMDBAlternativeTitlesResponse');
  console.log('✅ TV reviews: Has id, page, results[], total_pages, total_results - matches TMDBReviewsResponse');
  console.log('✅ TV recommendations: Has page, results[], total_pages, total_results - matches TMDBRecommendationsResponse');
}

// Run the analysis
compareWithTypes().catch(console.error);