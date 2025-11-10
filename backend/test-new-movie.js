const axios = require('axios');

const BASE_URL = 'http://localhost:3000';
const TEST_USER = {
  email: 'test@example.com',
  password: 'test123',
  name: 'Test User'
};

async function testNewMovie() {
  console.log('🎬 Testing new movie creation with TMDB enrichment...');
  
  try {
    // Check if server is running
    console.log('🔍 Checking server status...');
    const health = await axios.get(`${BASE_URL}/api/health`);
    console.log('✅ Server is running:', health.data);

    // Login with existing user
    console.log('🔐 Logging in with existing user...');
    const loginResponse = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: TEST_USER.email,
      password: TEST_USER.password
    });
    
    const { token } = loginResponse.data;
    console.log('✅ Login successful');

    // Create video with a different movie - The Dark Knight (2008)
    console.log('🎥 Creating video with The Dark Knight (2008)...');
    const videoData = {
      title: 'The Dark Knight',
      description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      isPublic: true,
      imdbId: 'tt0468569', // The Dark Knight
      mediaType: 'movie',
      tmdbId: 155, // TMDB ID for The Dark Knight
      enableTmdbEnrichment: true,
      magnetLinks: [
        'magnet:?xt=urn:btih:5f2e028186a8be8edf2a8f02b5884e95a3955aac&dn=Charli.i.shokoladnaja.fabrika.2005.x264.BDRip%281080p%29.HDReactor.mkv&tr=http%3A%2F%2Ftr0.torrent4me.com%2Fann%3Fuk%3DxdHtKDcVxB&tr=http%3A%2F%2Ftr0.tor4me.info%2Fann%3Fuk%3DxdHtKDcVxB&tr=http%3A%2F%2Ftr0.tor2me.info%2Fann%3Fuk%3DxdHtKDcVxB&tr=http%3A%2F%2Fretracker.local%2Fannounce'
      ]
    };

    const createResponse = await axios.post(`${BASE_URL}/api/videos`, videoData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const createdVideo = createResponse.data.video;
    console.log('✅ Video created successfully with ID:', createdVideo.id);

    // Wait a bit for TMDB enrichment to complete
    console.log('⏳ Waiting for TMDB enrichment to complete...');
    await new Promise(resolve => setTimeout(resolve, 8000));

    // Fetch the video again to see TMDB enrichment
    console.log('🔍 Fetching video with TMDB enrichment...');
    const fetchResponse = await axios.get(`${BASE_URL}/api/videos/${createdVideo.id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const enrichedVideo = fetchResponse.data;
    console.log('✅ Video fetched with enrichment:');
    console.log('🎬 Title:', enrichedVideo.title);
    console.log('📅 Release Date:', enrichedVideo.releaseDate);
    console.log('🎭 Genres:', enrichedVideo.genres);
    
    if (enrichedVideo.tmdbData) {
      console.log('📊 TMDB Data Available:', Object.keys(enrichedVideo.tmdbData));
    }

    console.log('🎉 Test completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    if (error.response?.status === 401) {
      console.log('🔐 Authentication failed. Please check your credentials.');
    }
    process.exit(1);
  }
}

// Run the test
testNewMovie();