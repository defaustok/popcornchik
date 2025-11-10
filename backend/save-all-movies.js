const axios = require('axios');

const API_BASE_URL = 'http://localhost:3000';

// Configuration for fetching movies dynamically
const CONFIG = {
  source: 'trending', // 'trending', 'popular', or 'top-rated'
  timeWindow: 'week', // 'day' or 'week' (for trending)
  maxMovies: 50, // Maximum number of movies to process
  startPage: 1, // Starting page number
  maxPages: 3, // Maximum pages to fetch
  delayBetweenMovies: 1000, // Delay in ms between processing movies
  delayAfterCreation: 2000, // Delay in ms to wait for TMDB enrichment
  batchSize: 20 // Number of movies per page
};

/**
 * Fetch movies from TMDB API dynamically
 */
async function fetchMoviesFromTMDB(page = 1) {
  try {
    console.log(`📡 Fetching ${CONFIG.source} movies (page ${page})...`);
    
    let endpoint;
    let params = { page };
    
    switch (CONFIG.source) {
      case 'trending':
        endpoint = `/api/trending`;
        params = { 
          page, 
          media_type: 'movie', 
          time_window: CONFIG.timeWindow,
          language: 'en-US'
        };
        break;
      case 'popular':
        endpoint = '/api/popular';
        params = { 
          page, 
          media_type: 'movie',
          language: 'en-US'
        };
        break;
      case 'top-rated':
        endpoint = '/api/top-rated';
        params = { 
          page, 
          media_type: 'movie',
          language: 'en-US'
        };
        break;
      default:
        throw new Error(`Unknown source: ${CONFIG.source}`);
    }
    
    const response = await axios.get(`${API_BASE_URL}${endpoint}`, { params });
    
    if (response.data && response.data.results) {
      console.log(`✅ Fetched ${response.data.results.length} movies from page ${page}`);
      return response.data.results;
    } else {
      console.log(`⚠️  No results found on page ${page}`);
      return [];
    }
  } catch (error) {
    console.error(`❌ Failed to fetch movies from TMDB: ${error.message}`);
    return [];
  }
}

/**
 * Get IMDb ID for a movie using TMDB ID
 */
async function getImdbIdForMovie(tmdbId) {
  try {
    console.log(`🔍 Getting IMDb ID for TMDB movie ${tmdbId}...`);
    
    const response = await axios.get(`${API_BASE_URL}/api/imdb/public/movie/${tmdbId}`);
    
    if (response.data && response.data.imdb_id) {
      console.log(`✅ Found IMDb ID: ${response.data.imdb_id}`);
      return response.data.imdb_id;
    } else {
      console.log(`⚠️  No IMDb ID found for TMDB movie ${tmdbId}`);
      return null;
    }
  } catch (error) {
    console.error(`❌ Failed to get IMDb ID for TMDB movie ${tmdbId}: ${error.message}`);
    return null;
  }
}

async function loginAndGetToken() {
  try {
    console.log('🔐 Logging in to get authentication token...');
    const loginResponse = await axios.post(`${API_BASE_URL}/api/auth/login`, {
      email: 'oleksiikoval.a@gmail.com',
      password: 'Vesper837737!'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Login successful, token obtained\n');
    return token;
  } catch (error) {
    console.error('❌ Login failed:', error.message);
    throw error;
  }
}

async function saveMovie(token, movieData, index, total) {
  const { tmdbId, imdbId, title } = movieData;
  const progress = `[${index + 1}/${total}]`;
  
  try {
    console.log(`\n${progress} Processing: ${title}`);
    console.log(`   TMDB ID: ${tmdbId}, IMDB ID: ${imdbId}`);
    
    // Check if movie already exists
    try {
      const existingResponse = await axios.get(
        `${API_BASE_URL}/api/videos/imdb/${imdbId}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (existingResponse.data && existingResponse.data.video) {
        console.log(`   ✅ Already exists: ${existingResponse.data.video.title} (ID: ${existingResponse.data.video.id})`);
        return { status: 'exists', videoId: existingResponse.data.video.id };
      }
    } catch (findError) {
      // Movie doesn't exist, continue with creation
      console.log(`   📝 Movie not found, creating new entry...`);
    }
    
    // Create new video without magnet links
    const createVideoData = {
      isPublic: true,
      imdbId: imdbId,
      magnetLinks: [], // Empty array - no magnets
      tmdbId: tmdbId,
      mediaType: 'movie'
    };
    
    const createResponse = await axios.post(
      `${API_BASE_URL}/api/videos`,
      createVideoData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    const createdVideo = createResponse.data.video;
    console.log(`   ✅ Created: ${createdVideo.title} (ID: ${createdVideo.id})`);
    
    // Wait a bit for TMDB enrichment to process
    console.log(`   ⏳ Waiting for TMDB enrichment...`);
    await new Promise(resolve => setTimeout(resolve, CONFIG.delayAfterCreation));
    
    // Verify the video was enriched
    try {
      const enrichedResponse = await axios.get(
        `${API_BASE_URL}/api/videos/${createdVideo.id}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const enrichedVideo = enrichedResponse.data.video;
      const hasEnrichment = enrichedVideo.voteCount > 0 || enrichedVideo.popularity > 0 || (enrichedVideo.genres && enrichedVideo.genres.length > 0);
      
      console.log(`   📊 Enrichment check:`);
      console.log(`      Title: ${enrichedVideo.title}`);
      console.log(`      Vote Average: ${enrichedVideo.voteAverage || 'N/A'}`);
      console.log(`      Vote Count: ${enrichedVideo.voteCount || 'N/A'}`);
      console.log(`      Popularity: ${enrichedVideo.popularity || 'N/A'}`);
      console.log(`      Genres: ${enrichedVideo.genres ? enrichedVideo.genres.length : 0}`);
      console.log(`      TMDB Enrichment: ${hasEnrichment ? '✅' : '❌'}`);
      
      return { status: 'created', videoId: createdVideo.id, enriched: hasEnrichment };
      
    } catch (enrichmentError) {
      console.log(`   ⚠️  Could not verify enrichment: ${enrichmentError.message}`);
      return { status: 'created', videoId: createdVideo.id, enriched: false };
    }
    
  } catch (error) {
    console.error(`   ❌ Failed to save movie: ${error.message}`);
    if (error.response) {
      console.error(`      Status: ${error.response.status}`);
      console.error(`      Data:`, error.response.data);
    }
    return { status: 'failed', error: error.message };
  }
}

async function saveAllMovies() {
  console.log('🎬 Starting to save movies dynamically without magnets...\n');
  console.log(`📋 Configuration:`);
  console.log(`   Source: ${CONFIG.source}`);
  console.log(`   Time Window: ${CONFIG.timeWindow}`);
  console.log(`   Max Movies: ${CONFIG.maxMovies}`);
  console.log(`   Max Pages: ${CONFIG.maxPages}`);
  console.log('');
  
  const startTime = Date.now();
  const results = {
    total: 0,
    created: 0,
    exists: 0,
    failed: 0,
    enriched: 0,
    skippedNoImdb: 0
  };
  
  try {
    // Login and get token
    const token = await loginAndGetToken();
    
    const processedMovies = new Set(); // Track processed TMDB IDs to avoid duplicates
    let currentPage = CONFIG.startPage;
    let moviesToProcess = [];
    
    // Fetch movies from multiple pages if needed
    while (moviesToProcess.length < CONFIG.maxMovies && currentPage <= CONFIG.maxPages) {
      console.log(`📖 Fetching page ${currentPage}...`);
      const pageMovies = await fetchMoviesFromTMDB(currentPage);
      
      if (pageMovies.length === 0) {
        console.log(`⚠️  No more movies found, stopping at page ${currentPage - 1}`);
        break;
      }
      
      // Add unique movies to our list
      for (const movie of pageMovies) {
        if (!processedMovies.has(movie.id) && moviesToProcess.length < CONFIG.maxMovies) {
          moviesToProcess.push(movie);
          processedMovies.add(movie.id);
        }
      }
      
      console.log(`📊 Total unique movies collected: ${moviesToProcess.length}`);
      currentPage++;
      
      // Small delay between page fetches
      if (currentPage <= CONFIG.maxPages) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
    
    console.log(`\n🎯 Found ${moviesToProcess.length} unique movies to process\n`);
    results.total = moviesToProcess.length;
    
    // Process movies one by one
    for (let i = 0; i < moviesToProcess.length; i++) {
      const tmdbMovie = moviesToProcess[i];
      console.log(`\n[${i + 1}/${moviesToProcess.length}] Processing: ${tmdbMovie.title}`);
      console.log(`   TMDB ID: ${tmdbMovie.id}`);
      
      // Get IMDb ID for this movie
      const imdbId = await getImdbIdForMovie(tmdbMovie.id);
      
      if (!imdbId) {
        console.log(`   ⚠️  Skipping - no IMDb ID found`);
        results.skippedNoImdb++;
        continue;
      }
      
      const movieData = {
        tmdbId: tmdbMovie.id,
        imdbId: imdbId,
        title: tmdbMovie.title
      };
      
      const result = await saveMovie(token, movieData, i, moviesToProcess.length);
      
      // Update results
      if (result.status === 'created') {
        results.created++;
        if (result.enriched) results.enriched++;
      } else if (result.status === 'exists') {
        results.exists++;
      } else if (result.status === 'failed') {
        results.failed++;
      }
      
      // Add delay between movies to avoid overwhelming the API
      if (i < moviesToProcess.length - 1) {
        await new Promise(resolve => setTimeout(resolve, CONFIG.delayBetweenMovies));
      }
    }
    
  } catch (error) {
    console.error('\n❌ Script failed:', error.message);
  } finally {
    const endTime = Date.now();
    const duration = (endTime - startTime) / 1000;
    
    console.log('\n' + '='.repeat(60));
    console.log('📊 FINAL RESULTS');
    console.log('='.repeat(60));
    console.log(`Total movies found: ${results.total}`);
    console.log(`✅ Created: ${results.created}`);
    console.log(`ℹ️  Already existed: ${results.exists}`);
    console.log(`❌ Failed: ${results.failed}`);
    console.log(`⚠️  Skipped (no IMDb ID): ${results.skippedNoImdb}`);
    console.log(`🎯 Successfully enriched: ${results.enriched}`);
    console.log(`⏱️  Total duration: ${duration.toFixed(2)} seconds`);
    if (results.created > 0) {
      console.log(`⚡ Average time per created movie: ${(duration / results.created).toFixed(2)} seconds`);
    }
    console.log('='.repeat(60));
  }
}

// Run the script
saveAllMovies().catch(console.error);