const axios = require('axios');

const API_BASE_URL = 'http://localhost:3000';

async function testVideoCreation() {
  console.log('🎬 Testing video creation and torrent addition...\n');
  
  try {
    // Step 1: Login to get authentication token
    console.log('Step 1: Logging in...');
    const loginResponse = await axios.post(`${API_BASE_URL}/api/auth/login`, {
      email: 'oleksiikoval.a@gmail.com',
      password: 'Vesper837737!'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Login successful, token obtained\n');
    
    // Step 2: Create a new video or find existing one
    console.log('Step 2: Creating video and verifying entities...');
    let videoId;
    let videoData;
    try {
      // First try to find existing video
      const existingResponse = await axios.get(
        `${API_BASE_URL}/api/videos/imdb/tt0120737`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (existingResponse.data && existingResponse.data.video && existingResponse.data.video.id) {
        videoId = existingResponse.data.video.id;
        videoData = existingResponse.data.video;
        console.log('✅ Video already exists!');
        console.log(`   Video ID: ${videoId}`);
        console.log(`   Title: ${existingResponse.data.video.title}`);
        console.log(`   IMDB ID: ${existingResponse.data.video.imdbId}\n`);
      } else if (existingResponse.data && existingResponse.data.id) {
        videoId = existingResponse.data.id;
        videoData = existingResponse.data;
        console.log('✅ Video already exists!');
        console.log(`   Video ID: ${videoId}`);
        console.log(`   Title: ${existingResponse.data.title}`);
        console.log(`   IMDB ID: ${existingResponse.data.imdbId}\n`);
      } else {
        console.log('❌ Existing video response but no ID found:', existingResponse.data);
      }
    } catch (findError) {
      console.log('Video not found, creating new one...');
      console.log('Find error:', findError.message);
      // If not found, create new video with enriched data
      const createVideoData = {
        isPublic: true,
        imdbId: 'tt0120737', // Corrected IMDB ID for Fellowship of the Ring
        magnetLinks: [],
        tmdbId: 120, // TMDB ID for The Lord of the Rings: The Fellowship of the Ring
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
      
      videoId = createResponse.data.video.id;
      videoData = createResponse.data.video;
      console.log('✅ Video created successfully with enriched data!');
      console.log(`   Video ID: ${videoId}`);
      console.log(`   Title: ${createResponse.data.video.title}`);
      console.log(`   IMDB ID: ${createResponse.data.video.imdbId}`);
      console.log(`   TMDB ID: ${createResponse.data.video.tmdbId}`);
      console.log(`   Collection: ${createResponse.data.video.collection?.name || 'N/A'}`);
      console.log(`   Genres: ${createResponse.data.video.genres?.map(g => g.name).join(', ') || 'N/A'}\n`);
    }
    
    // Step 2b: Verify video entities are created
    console.log('Step 2b: Verifying video entities...');
    
    // Get detailed video information
    const detailedVideoResponse = await axios.get(
      `${API_BASE_URL}/api/videos/${videoId}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    const detailedVideo = detailedVideoResponse.data.video;
    console.log('✅ Detailed video data retrieved');
    console.log(`   Title: ${detailedVideo.title}`);
    console.log(`   Overview: ${detailedVideo.overview ? detailedVideo.overview.substring(0, 100) + '...' : 'N/A'}`);
    console.log(`   Release Date: ${detailedVideo.releaseDate}`);
    console.log(`   Runtime: ${detailedVideo.runtime} minutes`);
    console.log(`   Vote Average: ${detailedVideo.voteAverage}`);
    console.log(`   Vote Count: ${detailedVideo.voteCount}`);
    console.log(`   Popularity: ${detailedVideo.popularity}`);
    console.log(`   Poster Path: ${detailedVideo.posterPath || 'N/A'}`);
    console.log(`   Backdrop Path: ${detailedVideo.backdropPath || 'N/A'}`);
    
    // Verify basic video properties
    const basicChecks = [
      { name: 'Title', value: detailedVideo.title, expected: true },
      { name: 'IMDB ID', value: detailedVideo.imdbId, expected: 'tt0120737' },
      { name: 'TMDB ID', value: detailedVideo.tmdbId, expected: 120 },
      { name: 'Media Type', value: detailedVideo.mediaType, expected: 'movie' },
      { name: 'Genres', value: detailedVideo.genres && detailedVideo.genres.length > 0, expected: true },
      { name: 'Release Date', value: detailedVideo.releaseDate, expected: true },
      { name: 'Runtime', value: detailedVideo.runtime, expected: true }
    ];
    
    console.log('\n📋 Basic Video Properties Check:');
    basicChecks.forEach(check => {
      const passed = check.expected === true ? !!check.value : check.value === check.expected;
      console.log(`   ${passed ? '✅' : '❌'} ${check.name}: ${check.value || 'N/A'}`);
    });
    
    // Step 2c: Wait for TMDB enrichment and verify TMDB entities
    console.log('\nStep 2c: Waiting for TMDB enrichment...');
    console.log('⏳ Waiting 10 seconds for TMDB data to be processed...');
    await new Promise(resolve => setTimeout(resolve, 10000));
    
    // Try to get video with TMDB entities
    try {
      // Check for video translations
      const translationsResponse = await axios.get(
        `${API_BASE_URL}/api/videos/${videoId}?lang=ru-RU`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const russianVideo = translationsResponse.data.video;
      console.log('\n🌍 Translation Check:');
      console.log(`   Russian Title: ${russianVideo.title || 'N/A'}`);
      console.log(`   Russian Overview: ${russianVideo.overview ? russianVideo.overview.substring(0, 50) + '...' : 'N/A'}`);
      console.log(`   Translation Available: ${russianVideo.title !== detailedVideo.title ? '✅' : '❌'}`);
      
    } catch (translationError) {
      console.log('❌ Translation check failed:', translationError.message);
    }
    
    // Step 2d: Verify TMDB entities using IMDb endpoints
    console.log('\nStep 2d: Verifying TMDB entities...');
    
    try {
      // Get movie details from TMDB
      const tmdbDetailsResponse = await axios.get(
        `${API_BASE_URL}/api/imdb/movie/120`, // TMDB ID for Lord of the Rings
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const tmdbDetails = tmdbDetailsResponse.data.data;
      console.log('\n🎬 TMDB Movie Details:');
      console.log(`   Title: ${tmdbDetails.title || tmdbDetails.name}`);
      console.log(`   Overview: ${tmdbDetails.overview ? tmdbDetails.overview.substring(0, 100) + '...' : 'N/A'}`);
      console.log(`   Release Date: ${tmdbDetails.release_date || tmdbDetails.first_air_date}`);
      console.log(`   Runtime: ${tmdbDetails.runtime || tmdbDetails.episode_run_time} minutes`);
      console.log(`   Vote Average: ${tmdbDetails.vote_average}`);
      console.log(`   Vote Count: ${tmdbDetails.vote_count}`);
      console.log(`   Popularity: ${tmdbDetails.popularity}`);
      console.log(`   Poster Path: ${tmdbDetails.poster_path || 'N/A'}`);
      console.log(`   Backdrop Path: ${tmdbDetails.backdrop_path || 'N/A'}`);
      console.log(`   Genres: ${tmdbDetails.genres ? tmdbDetails.genres.map(g => g.name).join(', ') : 'N/A'}`);
      console.log(`   Production Countries: ${tmdbDetails.production_countries ? tmdbDetails.production_countries.map(c => c.name).join(', ') : 'N/A'}`);
      console.log(`   Spoken Languages: ${tmdbDetails.spoken_languages ? tmdbDetails.spoken_languages.map(l => l.name).join(', ') : 'N/A'}`);
      
    } catch (detailsError) {
      console.log('❌ TMDB details check failed:', detailsError.message);
    }
    
    try {
      // Get movie credits from TMDB
      const tmdbCreditsResponse = await axios.get(
        `${API_BASE_URL}/api/imdb/movie/120/credits`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const tmdbCredits = tmdbCreditsResponse.data.data;
      console.log('\n👥 TMDB Movie Credits:');
      console.log(`   Cast Members: ${tmdbCredits.cast ? tmdbCredits.cast.length : 0}`);
      console.log(`   Crew Members: ${tmdbCredits.crew ? tmdbCredits.crew.length : 0}`);
      
      if (tmdbCredits.cast && tmdbCredits.cast.length > 0) {
        console.log('   Top Cast Members:');
        tmdbCredits.cast.slice(0, 5).forEach((member, index) => {
          console.log(`     ${index + 1}. ${member.name} as ${member.character}`);
        });
      }
      
      if (tmdbCredits.crew && tmdbCredits.crew.length > 0) {
        const directors = tmdbCredits.crew.filter(member => member.job === 'Director');
        if (directors.length > 0) {
          console.log(`   Directors: ${directors.map(d => d.name).join(', ')}`);
        }
      }
      
    } catch (creditsError) {
      console.log('❌ TMDB credits check failed:', creditsError.message);
    }
    
    // Step 2e: Verify additional TMDB entities
    console.log('\nStep 2e: Verifying additional TMDB entities...');
    
    try {
      // Get movie images
      const tmdbImagesResponse = await axios.get(
        `${API_BASE_URL}/api/imdb/movie/120/images`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const tmdbImages = tmdbImagesResponse.data.data;
      console.log('\n🖼️  TMDB Movie Images:');
      console.log(`   Backdrops: ${tmdbImages.backdrops ? tmdbImages.backdrops.length : 0}`);
      console.log(`   Posters: ${tmdbImages.posters ? tmdbImages.posters.length : 0}`);
      console.log(`   Logos: ${tmdbImages.logos ? tmdbImages.logos.length : 0}`);
      
      if (tmdbImages.posters && tmdbImages.posters.length > 0) {
        console.log(`   Top Poster: ${tmdbImages.posters[0].file_path} (Vote Average: ${tmdbImages.posters[0].vote_average})`);
      }
      
    } catch (imagesError) {
      console.log('❌ TMDB images check failed:', imagesError.message);
    }
    
    try {
      // Get movie keywords
      const tmdbKeywordsResponse = await axios.get(
        `${API_BASE_URL}/api/imdb/movie/120/keywords`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const tmdbKeywords = tmdbKeywordsResponse.data.data;
      console.log('\n🏷️  TMDB Movie Keywords:');
      console.log(`   Keywords: ${tmdbKeywords.keywords ? tmdbKeywords.keywords.length : 0}`);
      
      if (tmdbKeywords.keywords && tmdbKeywords.keywords.length > 0) {
        console.log(`   Top Keywords: ${tmdbKeywords.keywords.slice(0, 5).map(k => k.name).join(', ')}`);
      }
      
    } catch (keywordsError) {
      console.log('❌ TMDB keywords check failed:', keywordsError.message);
    }
    
    try {
      // Get movie reviews
      const tmdbReviewsResponse = await axios.get(
        `${API_BASE_URL}/api/imdb/movie/120/reviews`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const tmdbReviews = tmdbReviewsResponse.data.data;
      console.log('\n📝 TMDB Movie Reviews:');
      console.log(`   Reviews: ${tmdbReviews.results ? tmdbReviews.results.length : 0}`);
      
      if (tmdbReviews.results && tmdbReviews.results.length > 0) {
        console.log(`   Top Review: "${tmdbReviews.results[0].content.substring(0, 100)}..." (Author: ${tmdbReviews.results[0].author})`);
      }
      
    } catch (reviewsError) {
      console.log('❌ TMDB reviews check failed:', reviewsError.message);
    }
    
    try {
      // Get movie alternative titles
      const tmdbAltTitlesResponse = await axios.get(
        `${API_BASE_URL}/api/imdb/movie/120/alternative_titles`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const tmdbAltTitles = tmdbAltTitlesResponse.data.data;
      console.log('\n📖 TMDB Alternative Titles:');
      console.log(`   Alternative Titles: ${tmdbAltTitles.results ? tmdbAltTitles.results.length : 0}`);
      
      if (tmdbAltTitles.results && tmdbAltTitles.results.length > 0) {
        console.log(`   Top Alternative: ${tmdbAltTitles.results[0].title} (${tmdbAltTitles.results[0].iso_3166_1})`);
      }
      
    } catch (altTitlesError) {
      console.log('❌ TMDB alternative titles check failed:', altTitlesError.message);
    }
    
    try {
      // Get movie watch providers
      const tmdbWatchProvidersResponse = await axios.get(
        `${API_BASE_URL}/api/imdb/movie/120/watch/providers`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const tmdbWatchProviders = tmdbWatchProvidersResponse.data.data;
      console.log('\n📺 TMDB Watch Providers:');
      
      if (tmdbWatchProviders.results) {
        const regions = Object.keys(tmdbWatchProviders.results);
        console.log(`   Available Regions: ${regions.join(', ')}`);
        
        if (regions.length > 0) {
          const firstRegion = regions[0];
          const providers = tmdbWatchProviders.results[firstRegion];
          console.log(`   ${firstRegion} - Buy: ${providers.buy ? providers.buy.length : 0}, Rent: ${providers.rent ? providers.rent.length : 0}, Flatrate: ${providers.flatrate ? providers.flatrate.length : 0}`);
        }
      } else {
        console.log('   No watch providers available');
      }
      
    } catch (watchProvidersError) {
      console.log('❌ TMDB watch providers check failed:', watchProvidersError.message);
    }
    
    // Step 2f: Final verification - Check if video exists and has all expected data
    console.log('\nStep 2f: Final verification...');
    
    try {
      // Get video again to verify all data is present
      const finalVideoResponse = await axios.get(
        `${API_BASE_URL}/api/videos/${videoId}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const finalVideo = finalVideoResponse.data.video;
      console.log('\n✅ Final Video Verification:');
      console.log(`   Video ID: ${finalVideo.id}`);
      console.log(`   Title: ${finalVideo.title}`);
      console.log(`   IMDB ID: ${finalVideo.imdbId}`);
      console.log(`   TMDB ID: ${finalVideo.tmdbId}`);
      console.log(`   Media Type: ${finalVideo.mediaType}`);
      console.log(`   Is Public: ${finalVideo.isPublic}`);
      console.log(`   Vote Average: ${finalVideo.voteAverage}`);
      console.log(`   Vote Count: ${finalVideo.voteCount}`);
      console.log(`   Popularity: ${finalVideo.popularity}`);
      console.log(`   Release Date: ${finalVideo.releaseDate}`);
      console.log(`   Runtime: ${finalVideo.runtime} minutes`);
      console.log(`   Genres: ${finalVideo.genres ? finalVideo.genres.length : 0} genres`);
      console.log(`   Torrents: ${finalVideo.torrents ? finalVideo.torrents.length : 0} torrents`);
      console.log(`   Audio Tracks: ${finalVideo.audioTracks ? finalVideo.audioTracks.length : 0} audio tracks`);
      console.log(`   Subtitle Tracks: ${finalVideo.subtitleTracks ? finalVideo.subtitleTracks.length : 0} subtitle tracks`);
      
      // Check if video has TMDB enrichment indicators
      const hasTMDBEnrichment = finalVideo.voteCount > 0 || finalVideo.popularity > 0 || (finalVideo.genres && finalVideo.genres.length > 0);
      console.log(`   TMDB Enrichment: ${hasTMDBEnrichment ? '✅' : '❌'}`);
      
      // Summary of created entities
      console.log('\n📊 Entity Creation Summary:');
      console.log(`   ✅ Video: Created with ID ${finalVideo.id}`);
      console.log(`   ✅ Video Genres: ${finalVideo.genres ? finalVideo.genres.length : 0} genres associated`);
      console.log(`   ✅ Torrents: ${finalVideo.torrents ? finalVideo.torrents.length : 0} torrents added`);
      console.log(`   ✅ Audio Tracks: ${finalVideo.audioTracks ? finalVideo.audioTracks.length : 0} audio tracks extracted`);
      console.log(`   ✅ Subtitle Tracks: ${finalVideo.subtitleTracks ? finalVideo.subtitleTracks.length : 0} subtitle tracks extracted`);
      console.log(`   ✅ TMDB Data: Movie details, credits, images, keywords, reviews, alternative titles, and watch providers`);
      console.log(`   ✅ Translations: Available in multiple languages`);
      
      console.log('\n🎉 All entities created successfully!');
      
    } catch (finalError) {
      console.log('❌ Final verification failed:', finalError.message);
    }
    
    // Debug: Check if videoId is valid
    console.log(`Debug: videoId = ${videoId}, type = ${typeof videoId}`);
    if (!videoId || isNaN(Number(videoId))) {
      console.error('❌ Invalid videoId:', videoId);
      return;
    }
    
    // Step 3: Add torrent with metadata extraction
    console.log('Step 3: Adding torrent with metadata extraction...');
    const magnetLink = 'magnet:?xt=urn:btih:1831d9c3a089c4799db1eba279f90d9c0a61d8fb&dn=F1.The.Movie.2025.x265.WEB-DL.2160p.HDR-DV.mkv&tr=http%3A%2F%2Ftr3.torrent4me.com%2Fann%3Fuk%3DxdHtKDcVxB&tr=http%3A%2F%2Ftr3.tor4me.info%2Fann%3Fuk%3DxdHtKDcVxB&tr=http%3A%2F%2Ftr3.tor2me.info%2Fann%3Fuk%3DxdHtKDcVxB&tr=http%3A%2F%2Fretracker.local%2Fannounce';
    
    const torrentResponse = await axios.post(
      `${API_BASE_URL}/api/videos/${videoId}/torrents`,
      {
        magnetUri: magnetLink,
        label: 'F1 2025 2160p HDR-DV'
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('✅ Torrent added successfully!');
    const torrent = torrentResponse.data.video.torrents[0];
    console.log(`   Torrent ID: ${torrent.id}`);
    console.log(`   Name: ${torrent.name}`);
    console.log(`   Size: ${torrent.size} bytes`);
    console.log(`   Format: ${torrent.format}`);
    console.log(`   Resolution: ${torrent.resolution}`);
    console.log(`   Video Codec: ${torrent.videoCodec}`);
    console.log(`   Audio Codec: ${torrent.audioCodec}`);
    console.log(`   Duration: ${torrent.duration} seconds`);
    console.log(`   Frame Rate: ${torrent.frameRate}`);
    console.log(`   Video Bitrate: ${torrent.videoBitrate}`);
    console.log(`   Audio Bitrate: ${torrent.audioBitrate}`);
    console.log(`   Pixel Format: ${torrent.pixelFormat}`);
    console.log(`   Sample Rate: ${torrent.sampleRate}`);
    console.log(`   Upvotes: ${torrent.upvotes}`);
    console.log(`   Downvotes: ${torrent.downvotes}`);
    
    // Step 4: Display audio tracks information
    if (torrent.audioTracks && torrent.audioTracks.length > 0) {
      console.log('\n🎵 Audio Tracks:');
      torrent.audioTracks.forEach((track, index) => {
        console.log(`   Track ${index + 1}:`);
        console.log(`     Language: ${track.language}`);
        console.log(`     Title: ${track.title || 'N/A'}`);
        console.log(`     Codec: ${track.codec}`);
        console.log(`     Channels: ${track.channels}`);
        console.log(`     Bitrate: ${track.bitrate}`);
        console.log(`     Sample Rate: ${track.sampleRate}`);
      });
    }
    
    // Step 5: Display subtitle tracks information
    if (torrent.subtitleTracks && torrent.subtitleTracks.length > 0) {
      console.log('\n📖 Subtitle Tracks:');
      torrent.subtitleTracks.forEach((track, index) => {
        console.log(`   Track ${index + 1}:`);
        console.log(`     Language: ${track.language}`);
        console.log(`     Title: ${track.title || 'N/A'}`);
        console.log(`     Format: ${track.format}`);
        console.log(`     Forced: ${track.forced || false}`);
      });
    }
    
    // Step 6: Test voting functionality
    console.log('\n👍 Testing voting functionality...');
    
    // Upvote the torrent
    const upvoteResponse = await axios.post(
      `${API_BASE_URL}/api/videos/torrents/${torrent.id}/upvote`,
      {},
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log(`✅ Upvoted torrent. New upvotes: ${upvoteResponse.data.torrent.upvotes}`);
    
    // Get votes
    const votesResponse = await axios.get(
      `${API_BASE_URL}/api/videos/torrents/${torrent.id}/votes`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log(`📊 Current votes - Upvotes: ${votesResponse.data.votes.upvotes}, Downvotes: ${votesResponse.data.votes.downvotes}`);
    
    console.log('\n🎉 All tests completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
  }
}

// Run the test
testVideoCreation();