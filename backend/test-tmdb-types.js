#!/usr/bin/env node

/**
 * Test script to verify TMDB API responses match our TypeScript types
 * Tests all endpoints used in tmdb-data-aggregator.service.ts
 */

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

if (!TMDB_API_KEY) {
  console.error('❌ TMDB_API_KEY environment variable is required');
  process.exit(1);
}

// Test movie: The Matrix (ID: 603)
const TEST_MOVIE_ID = 603;
// Test TV show: Breaking Bad (ID: 1396)
const TEST_TV_ID = 1396;

const languages = ['ru-RU', 'uk-UK', 'en-US'];

async function makeRequest(url, description) {
  try {
    console.log(`\n📡 Testing: ${description}`);
    console.log(`🔗 URL: ${url}`);
    
    const response = await fetch(url);
    
    if (!response.ok) {
      console.error(`❌ HTTP ${response.status}: ${response.statusText}`);
      return null;
    }
    
    const data = await response.json();
    console.log(`✅ Success - Response keys: ${Object.keys(data).join(', ')}`);
    
    // Return the data for further analysis
    return data;
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    return null;
  }
}

function analyzeResponseStructure(data, expectedStructure, endpoint) {
  if (!data) return;
  
  console.log(`\n🔍 Analyzing response structure for ${endpoint}:`);
  
  // Check if expected properties exist
  for (const key of Object.keys(expectedStructure)) {
    if (data.hasOwnProperty(key)) {
      console.log(`  ✅ ${key}: ${typeof data[key]} ${Array.isArray(data[key]) ? '(array)' : ''}`);
    } else {
      console.log(`  ❌ Missing: ${key}`);
    }
  }
  
  // Check for unexpected properties
  const expectedKeys = new Set(Object.keys(expectedStructure));
  for (const key of Object.keys(data)) {
    if (!expectedKeys.has(key)) {
      console.log(`  ⚠️  Unexpected: ${key}: ${typeof data[key]}`);
    }
  }
}

async function testMovieEndpoints() {
  console.log('\n' + '='.repeat(60));
  console.log('🎬 TESTING MOVIE ENDPOINTS');
  console.log('='.repeat(60));
  
  // Test details for each language
  for (const lang of languages) {
    const url = `${BASE_URL}/movie/${TEST_MOVIE_ID}?api_key=${TMDB_API_KEY}&language=${lang}`;
    const data = await makeRequest(url, `Movie details (${lang})`);
    
    if (data && lang === 'en-US') {
      console.log('\n📝 Sample movie details structure:');
      console.log(`  Title: ${data.title}`);
      console.log(`  Overview: ${data.overview?.substring(0, 100)}...`);
      console.log(`  Runtime: ${data.runtime} minutes`);
      console.log(`  Genres: ${data.genres?.map(g => g.name).join(', ')}`);
      console.log(`  Release date: ${data.release_date}`);
    }
  }
  
  // Test other endpoints
  const endpoints = [
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/credits?api_key=${TMDB_API_KEY}`,
      description: 'Movie credits',
      expected: { id: 'number', cast: 'array', crew: 'array' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/alternative_titles?api_key=${TMDB_API_KEY}`,
      description: 'Movie alternative titles',
      expected: { id: 'number', titles: 'array' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/external_ids?api_key=${TMDB_API_KEY}`,
      description: 'Movie external IDs',
      expected: { id: 'number', imdb_id: 'string', facebook_id: 'string', instagram_id: 'string', twitter_id: 'string' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/images?api_key=${TMDB_API_KEY}&include_image_language=en,ru,uk,null`,
      description: 'Movie images',
      expected: { id: 'number', backdrops: 'array', logos: 'array', posters: 'array' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/keywords?api_key=${TMDB_API_KEY}`,
      description: 'Movie keywords',
      expected: { id: 'number', keywords: 'array' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/recommendations?api_key=${TMDB_API_KEY}`,
      description: 'Movie recommendations',
      expected: { page: 'number', results: 'array', total_pages: 'number', total_results: 'number' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/release_dates?api_key=${TMDB_API_KEY}`,
      description: 'Movie release dates',
      expected: { id: 'number', results: 'array' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/reviews?api_key=${TMDB_API_KEY}`,
      description: 'Movie reviews',
      expected: { id: 'number', page: 'number', results: 'array', total_pages: 'number', total_results: 'number' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/similar?api_key=${TMDB_API_KEY}`,
      description: 'Movie similar',
      expected: { page: 'number', results: 'array', total_pages: 'number', total_results: 'number' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/translations?api_key=${TMDB_API_KEY}`,
      description: 'Movie translations',
      expected: { id: 'number', translations: 'array' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/videos?api_key=${TMDB_API_KEY}&language=ru-RU,uk-UK,en-US`,
      description: 'Movie videos',
      expected: { id: 'number', results: 'array' }
    },
    {
      url: `${BASE_URL}/movie/${TEST_MOVIE_ID}/watch/providers?api_key=${TMDB_API_KEY}`,
      description: 'Movie watch providers',
      expected: { id: 'number', results: 'object' }
    }
  ];
  
  for (const endpoint of endpoints) {
    const data = await makeRequest(endpoint.url, endpoint.description);
    if (data) {
      analyzeResponseStructure(data, endpoint.expected, endpoint.description);
    }
  }
}

async function testTVEndpoints() {
  console.log('\n' + '='.repeat(60));
  console.log('📺 TESTING TV ENDPOINTS');
  console.log('='.repeat(60));
  
  // Test details for each language
  for (const lang of languages) {
    const url = `${BASE_URL}/tv/${TEST_TV_ID}?api_key=${TMDB_API_KEY}&language=${lang}`;
    const data = await makeRequest(url, `TV details (${lang})`);
    
    if (data && lang === 'en-US') {
      console.log('\n📝 Sample TV details structure:');
      console.log(`  Name: ${data.name}`);
      console.log(`  Overview: ${data.overview?.substring(0, 100)}...`);
      console.log(`  Episode runtime: ${data.episode_run_time?.join(', ')} minutes`);
      console.log(`  Genres: ${data.genres?.map(g => g.name).join(', ')}`);
      console.log(`  First air date: ${data.first_air_date}`);
      console.log(`  Number of seasons: ${data.number_of_seasons}`);
      console.log(`  Number of episodes: ${data.number_of_episodes}`);
    }
  }
  
  // Test TV-specific endpoints
  const endpoints = [
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/credits?api_key=${TMDB_API_KEY}`,
      description: 'TV credits',
      expected: { id: 'number', cast: 'array', crew: 'array' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/alternative_titles?api_key=${TMDB_API_KEY}`,
      description: 'TV alternative titles',
      expected: { id: 'number', titles: 'array' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/external_ids?api_key=${TMDB_API_KEY}`,
      description: 'TV external IDs',
      expected: { id: 'number', imdb_id: 'string', facebook_id: 'string', instagram_id: 'string', twitter_id: 'string' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/images?api_key=${TMDB_API_KEY}&include_image_language=en,ru,uk,null`,
      description: 'TV images',
      expected: { id: 'number', backdrops: 'array', logos: 'array', posters: 'array' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/keywords?api_key=${TMDB_API_KEY}`,
      description: 'TV keywords',
      expected: { id: 'number', keywords: 'array' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/recommendations?api_key=${TMDB_API_KEY}`,
      description: 'TV recommendations',
      expected: { page: 'number', results: 'array', total_pages: 'number', total_results: 'number' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/reviews?api_key=${TMDB_API_KEY}`,
      description: 'TV reviews',
      expected: { id: 'number', page: 'number', results: 'array', total_pages: 'number', total_results: 'number' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/similar?api_key=${TMDB_API_KEY}`,
      description: 'TV similar',
      expected: { page: 'number', results: 'array', total_pages: 'number', total_results: 'number' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/translations?api_key=${TMDB_API_KEY}`,
      description: 'TV translations',
      expected: { id: 'number', translations: 'array' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/videos?api_key=${TMDB_API_KEY}&language=ru-RU,uk-UK,en-US`,
      description: 'TV videos',
      expected: { id: 'number', results: 'array' }
    },
    {
      url: `${BASE_URL}/tv/${TEST_TV_ID}/watch/providers?api_key=${TMDB_API_KEY}`,
      description: 'TV watch providers',
      expected: { id: 'number', results: 'object' }
    }
  ];
  
  for (const endpoint of endpoints) {
    const data = await makeRequest(endpoint.url, endpoint.description);
    if (data) {
      analyzeResponseStructure(data, endpoint.expected, endpoint.description);
    }
  }
}

async function main() {
  console.log('🚀 Starting TMDB API Type Verification');
  console.log(`Using API Key: ${TMDB_API_KEY.substring(0, 10)}...`);
  
  try {
    await testMovieEndpoints();
    await testTVEndpoints();
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ TMDB API Type Verification Complete');
    console.log('='.repeat(60));
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    process.exit(1);
  }
}

main().catch(console.error);