const axios = require('axios');

async function testMovieDetails() {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    console.error('TMDB_API_KEY not found in environment');
    return;
  }

  // Test with The Matrix (ID: 603)
  const movieId = 603;
  const languages = ['en-US', 'ru-RU', 'uk-UK'];

  console.log('Testing TMDB Movie Details API...\n');

  for (const language of languages) {
    try {
      console.log(`\n=== ${language} Response ===`);
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}&language=${language}`
      );

      const data = response.data;
      console.log('Full response structure:');
      console.log(JSON.stringify(data, null, 2));

      // Compare with our current schema
      console.log('\n=== Field Analysis ===');
      console.log('Fields in API response:');
      Object.keys(data).forEach(key => {
        const value = data[key];
        const valueType = Array.isArray(value) ? 'array' : typeof value;
        console.log(`  ${key}: ${valueType} = ${JSON.stringify(value)?.substring(0, 100)}${JSON.stringify(value)?.length > 100 ? '...' : ''}`);
      });

    } catch (error) {
      console.error(`Error fetching ${language}:`, error.message);
    }
  }
}

// Run the test
testMovieDetails().catch(console.error);