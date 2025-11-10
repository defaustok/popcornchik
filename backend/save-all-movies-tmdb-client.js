const axios = require('axios');
const { MovieDb } = require('moviedb-promise');

const API_BASE_URL = 'http://localhost:3000';

// Configuration for fetching movies dynamically
const CONFIG = {
  source: 'top-rated', // 'trending', 'popular', or 'top-rated'
  timeWindow: 'week', // 'day' or 'week' (for trending)
  maxMovies: 1000, // Maximum number of movies to process
  startPage: 1, // Starting page number
  maxPages: 50, // Maximum pages to fetch (1000 movies / 20 per page = 50 pages)
  delayBetweenMovies: 1000, // Delay in ms between processing movies
  delayAfterCreation: 2000, // Delay in ms to wait for TMDB enrichment
  batchSize: 20 // Number of movies per page
};

// Initialize TMDB client
const tmdb = new MovieDb(process.env.TMDB_API_KEY);

/**
 * Fetch movies from TMDB API using the client
 */
async function fetchMoviesFromTMDB(page = 1) {
  try {
    console.log(`📡 Fetching ${CONFIG.source} movies (page ${page})...`);
    
    let response;
    
    switch (CONFIG.source) {
      case 'trending':
        response = await tmdb.trending({
          media_type: 'movie',
          time_window: CONFIG.timeWindow,
          page: page,
          language: 'en-US'
        });
        break;
      case 'popular':
        response = await tmdb.moviePopular({
          page: page,
          language: 'en-US'
        });
        break;
      case 'top-rated':
        response = await tmdb.movieTopRated({
          page: page,
          language: 'en-US'
        });
        break;
      default:
        throw new Error(`Unknown source: ${CONFIG.source}`);
    }
    
    if (response && response.results) {
      console.log(`✅ Fetched ${response.results.length} movies from page ${page}`);
      return response.results;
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
    
    const externalIds = await tmdb.movieExternalIds(tmdbId);
    
    if (externalIds && externalIds.imdb_id) {
      console.log(`✅ Found IMDb ID: ${externalIds.imdb_id}`);
      return externalIds.imdb_id;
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
      if (error.response.data && error.response.data.message) {
        console.error(`      Message: ${error.response.data.message}`);
      }
    }
    return { status: 'error', error: error.message };
  }
}

async function main() {
  console.log('🎬 Starting movie saving process...\n');
  console.log(`Configuration:`);
  console.log(`  Source: ${CONFIG.source}`);
  console.log(`  Time Window: ${CONFIG.timeWindow}`);
  console.log(`  Max Movies: ${CONFIG.maxMovies}`);
  console.log(`  Max Pages: ${CONFIG.maxPages}`);
  console.log(`  Start Page: ${CONFIG.startPage}`);
  console.log(`  Delay Between Movies: ${CONFIG.delayBetweenMovies}ms`);
  console.log(`  Delay After Creation: ${CONFIG.delayAfterCreation}ms\n`);
  
  // Check if TMDB API key is available
  if (!process.env.TMDB_API_KEY) {
    console.error('❌ TMDB_API_KEY environment variable is not set');
    console.log('Please set TMDB_API_KEY environment variable and try again.');
    process.exit(1);
  }
  
  const startTime = Date.now();
  let processedMovies = 0;
  let createdMovies = 0;
  let existingMovies = 0;
  let skippedMovies = 0;
  let errorCount = 0;
  
  try {
    // Login to get token
    const token = await loginAndGetToken();
    
    // Fetch movies from all pages
    const allMovies = [];
    let currentPage = CONFIG.startPage;
    
    while (currentPage <= CONFIG.startPage + CONFIG.maxPages - 1 && allMovies.length < CONFIG.maxMovies) {
      const movies = await fetchMoviesFromTMDB(currentPage);
      
      if (movies.length === 0) {
        console.log(`⚠️  No more movies found, stopping at page ${currentPage - 1}`);
        break;
      }
      
      allMovies.push(...movies);
      currentPage++;
      
      // Add delay between page requests
      if (currentPage <= CONFIG.startPage + CONFIG.maxPages - 1) {
        console.log(`⏳ Waiting before fetching next page...`);
        await new Promise(resolve => setTimeout(resolve, CONFIG.delayBetweenMovies));
      }
    }
    
    // Limit to maxMovies
    const moviesToProcess = allMovies.slice(0, CONFIG.maxMovies);
    console.log(`\n🎬 Processing ${moviesToProcess.length} movies...\n`);
    
    // Process each movie
    for (let i = 0; i < moviesToProcess.length; i++) {
      const movie = moviesToProcess[i];
      
      // Get IMDb ID for the movie
      const imdbId = await getImdbIdForMovie(movie.id);
      
      if (!imdbId) {
        console.log(`\n⚠️  Skipping movie: ${movie.title} (no IMDb ID found)`);
        skippedMovies++;
        continue;
      }
      
      // Save the movie
      const result = await saveMovie(token, {
        tmdbId: movie.id,
        imdbId: imdbId,
        title: movie.title
      }, processedMovies, CONFIG.maxMovies);
      
      // Update counters
      processedMovies++;
      if (result.status === 'created') {
        createdMovies++;
      } else if (result.status === 'exists') {
        existingMovies++;
      } else if (result.status === 'error') {
        errorCount++;
      }
      
      // Add delay between processing movies
      if (i < moviesToProcess.length - 1) {
        await new Promise(resolve => setTimeout(resolve, CONFIG.delayBetweenMovies));
      }
    }
    
  } catch (error) {
    console.error('\n❌ Fatal error:', error.message);
    errorCount++;
  }
  
  // Final summary
  const endTime = Date.now();
  const duration = (endTime - startTime) / 1000;
  
  console.log('\n' + '='.repeat(50));
  console.log('📊 FINAL SUMMARY');
  console.log('='.repeat(50));
  console.log(`Total Duration: ${duration.toFixed(2)} seconds`);
  console.log(`Processed Movies: ${processedMovies}`);
  console.log(`Created Movies: ${createdMovies}`);
  console.log(`Existing Movies: ${existingMovies}`);
  console.log(`Skipped Movies: ${skippedMovies}`);
  console.log(`Errors: ${errorCount}`);
  if (createdMovies > 0) {
    console.log(`Average time per created movie: ${(duration / createdMovies).toFixed(2)} seconds`);
  }
  console.log('='.repeat(50));
  
  console.log('\n✅ Process completed!');
}

// Run the main function
main().catch(error => {
  console.error('❌ Unhandled error:', error);
  process.exit(1);
});