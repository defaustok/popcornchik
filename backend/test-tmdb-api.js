// Test script to understand TMDB API response structure
const axios = require('axios');

const TMDB_API_KEY = 'e1f6a8f8bb9ab23570dfaafd403e4263';

async function testMovieDetails() {
  console.log('=== Testing Movie Details API ===');
  try {
    // Test with a popular movie (The Shawshank Redemption - ID 278)
    const response = await axios.get(`https://api.themoviedb.org/3/movie/278?api_key=${TMDB_API_KEY}&language=en-US`);
    console.log('Movie Details Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error fetching movie details:', error.message);
  }
}

async function testMovieCredits() {
  console.log('\n=== Testing Movie Credits API ===');
  try {
    const response = await axios.get(`https://api.themoviedb.org/3/movie/278/credits?api_key=${TMDB_API_KEY}&language=en-US`);
    console.log('Movie Credits Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error fetching movie credits:', error.message);
  }
}

async function testTVDetails() {
  console.log('\n=== Testing TV Details API ===');
  try {
    // Test with Breaking Bad - ID 1396
    const response = await axios.get(`https://api.themoviedb.org/3/tv/1396?api_key=${TMDB_API_KEY}&language=en-US`);
    console.log('TV Details Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error fetching TV details:', error.message);
  }
}

async function testTVCredits() {
  console.log('\n=== Testing TV Credits API ===');
  try {
    const response = await axios.get(`https://api.themoviedb.org/3/tv/1396/credits?api_key=${TMDB_API_KEY}&language=en-US`);
    console.log('TV Credits Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error fetching TV credits:', error.message);
  }
}

async function testSearch() {
  console.log('\n=== Testing Search API ===');
  try {
    const response = await axios.get(`https://api.themoviedb.org/3/search/multi?api_key=${TMDB_API_KEY}&query=breaking bad&language=en-US`);
    console.log('Search Response (first result):');
    console.log(JSON.stringify(response.data.results[0], null, 2));
  } catch (error) {
    console.error('Error searching:', error.message);
  }
}

async function testFindByImdbId() {
  console.log('\n=== Testing Find by IMDb ID API ===');
  try {
    // Shawshank Redemption IMDb ID: tt0111161
    const response = await axios.get(`https://api.themoviedb.org/3/find/tt0111161?api_key=${TMDB_API_KEY}&external_source=imdb_id&language=en-US`);
    console.log('Find by IMDb ID Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error finding by IMDb ID:', error.message);
  }
}

// Run all tests
async function runTests() {
  await testMovieDetails();
  await testMovieCredits();
  await testTVDetails();
  await testTVCredits();
  await testSearch();
  await testFindByImdbId();
}

runTests().catch(console.error);