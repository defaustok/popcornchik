const axios = require('axios');

const API_BASE = 'http://localhost:3000/api';

async function testVideoLocalization() {
  try {
    console.log('🎬 Testing Video Localization...\n');

    // Test with a well-known movie that has localized videos
    const movieId = 120; // The Lord of the Rings
    const languages = ['en-US', 'ru-RU', 'uk-UK'];

    for (const language of languages) {
      console.log(`Testing language: ${language}`);
      
      try {
        // Get video data for this language
        const response = await axios.get(`${API_BASE}/videos/tmdb/${movieId}`, {
          params: { lang: language },
          headers: {
            'Authorization': 'Bearer YOUR_TOKEN_HERE' // Add if authentication is required
          }
        });

        if (response.data && response.data.videos) {
          const videos = response.data.videos;
          console.log(`  Found ${videos.length} videos`);
          
          // Show first few videos with their language info
          videos.slice(0, 3).forEach((video, index) => {
            console.log(`  Video ${index + 1}: "${video.name}" (${video.type}) - ${video.iso6391}-${video.iso31661}`);
          });
        } else {
          console.log('  No videos found');
        }
      } catch (error) {
        console.log(`  Error: ${error.response?.data?.message || error.message}`);
      }
      
      console.log('');
    }

    console.log('✅ Video localization test completed');
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testVideoLocalization();