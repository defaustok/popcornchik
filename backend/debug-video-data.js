const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function debugVideoData() {
  console.log('🔍 Debugging video data from database...\n');
  
  try {
    // First, let's check what videos exist with the IMDb ID from our test
    const videosByImdb = await prisma.video.findMany({
      where: { 
        imdbId: 'tt0120737' 
      },
      include: {
        torrents: {
          include: {
            torrent: true
          }
        },
        genres: {
          include: {
            genre: true
          }
        },
        collection: true,
        cast: {
          include: {
            person: true
          }
        },
        crew: {
          include: {
            person: true
          }
        },
        keywords: {
          include: {
            keyword: true
          }
        },
        images: {
          include: {
            image: true
          }
        },
        translations: true,
        alternativeTitles: true,
        watchProviders: true
      }
    });
    
    console.log(`📊 Found ${videosByImdb.length} videos with IMDb ID tt0120737`);
    
    if (videosByImdb.length === 0) {
      console.log('❌ No videos found with IMDb ID tt0120737');
      
      // Let's check what videos exist at all
      const allVideos = await prisma.video.findMany({
        take: 5,
        orderBy: { id: 'desc' },
        include: {
          torrents: true,
          genres: true
        }
      });
      
      console.log('\n📋 Last 5 videos in database:');
      allVideos.forEach(video => {
        console.log(`   ID: ${video.id}`);
        console.log(`   Title: ${video.originalTitle}`);
        console.log(`   IMDb ID: ${video.imdbId}`);
        console.log(`   TMDB ID: ${video.tmdbId}`);
        console.log(`   Media Type: ${video.mediaType}`);
        console.log(`   Vote Average: ${video.voteAverage}`);
        console.log(`   Vote Count: ${video.voteCount}`);
        console.log(`   Popularity: ${video.popularity}`);
        console.log(`   Release Date: ${video.releaseDate}`);
        console.log(`   Runtime: ${video.runtime}`);
        console.log(`   Poster Path: ${video.posterPath}`);
        console.log(`   Backdrop Path: ${video.backdropPath}`);
        console.log(`   Status: ${video.status}`);
        console.log(`   Budget: ${video.budget}`);
        console.log(`   Revenue: ${video.revenue}`);
        console.log(`   Is Public: ${video.isPublic}`);
        console.log(`   Created: ${video.createdAt}`);
        console.log(`   Updated: ${video.updatedAt}`);
        console.log(`   Torrents: ${video.torrents.length}`);
        console.log(`   Genres: ${video.genres.length}`);
        console.log('   ---');
      });
      
      return;
    }
    
    // Debug the first video found
    const video = videosByImdb[0];
    console.log(`\n🔍 Detailed analysis of video ID ${video.id}:`);
    console.log('='.repeat(60));
    
    // Basic video fields
    console.log('\n📹 Basic Video Fields:');
    console.log(`   ID: ${video.id}`);
    console.log(`   Title: ${video.originalTitle}`);
    console.log(`   IMDb ID: ${video.imdbId}`);
    console.log(`   TMDB ID: ${video.tmdbId}`);
    console.log(`   Media Type: ${video.mediaType}`);
    console.log(`   Vote Average: ${video.voteAverage}`);
    console.log(`   Vote Count: ${video.voteCount}`);
    console.log(`   Popularity: ${video.popularity}`);
    console.log(`   Release Date: ${video.releaseDate}`);
    console.log(`   Runtime: ${video.runtime}`);
    console.log(`   Poster Path: ${video.posterPath}`);
    console.log(`   Backdrop Path: ${video.backdropPath}`);
    console.log(`   Status: ${video.status}`);
    console.log(`   Budget: ${video.budget}`);
    console.log(`   Revenue: ${video.revenue}`);
    console.log(`   Is Public: ${video.isPublic}`);
    console.log(`   Owner ID: ${video.ownerId}`);
    console.log(`   Collection ID: ${video.collectionId}`);
    
    // Check for null/undefined values
    console.log('\n⚠️  Null/Undefined Field Analysis:');
    const nullFields = [];
    if (video.originalTitle === null) nullFields.push('originalTitle');
    if (video.imdbId === null) nullFields.push('imdbId');
    if (video.tmdbId === null) nullFields.push('tmdbId');
    if (video.mediaType === null) nullFields.push('mediaType');
    if (video.voteAverage === null) nullFields.push('voteAverage');
    if (video.voteCount === null) nullFields.push('voteCount');
    if (video.popularity === null) nullFields.push('popularity');
    if (video.releaseDate === null) nullFields.push('releaseDate');
    if (video.runtime === null) nullFields.push('runtime');
    if (video.posterPath === null) nullFields.push('posterPath');
    if (video.backdropPath === null) nullFields.push('backdropPath');
    if (video.status === null) nullFields.push('status');
    if (video.budget === null) nullFields.push('budget');
    if (video.revenue === null) nullFields.push('revenue');
    
    if (nullFields.length === 0) {
      console.log('   ✅ No null fields found!');
    } else {
      console.log(`   ❌ Null fields: ${nullFields.join(', ')}`);
    }
    
    // Related entities
    console.log('\n🔗 Related Entities:');
    console.log(`   Torrents: ${video.torrents.length}`);
    console.log(`   Genres: ${video.genres.length}`);
    console.log(`   Cast Members: ${video.cast.length}`);
    console.log(`   Crew Members: ${video.crew.length}`);
    console.log(`   Keywords: ${video.keywords.length}`);
    console.log(`   Images: ${video.images.length}`);
    console.log(`   Translations: ${video.translations.length}`);
    console.log(`   Alternative Titles: ${video.alternativeTitles.length}`);
    console.log(`   Watch Providers: ${video.watchProviders.length}`);
    
    // Detailed torrent information
    if (video.torrents.length > 0) {
      console.log('\n📁 Torrent Details:');
      video.torrents.forEach((torrentLink, index) => {
        console.log(`   Torrent ${index + 1}:`);
        console.log(`     ID: ${torrentLink.torrent.id}`);
        console.log(`     Name: ${torrentLink.torrent.name}`);
        console.log(`     Info Hash: ${torrentLink.torrent.infoHash}`);
        console.log(`     Size: ${torrentLink.torrent.size} bytes`);
        console.log(`     Format: ${torrentLink.torrent.format}`);
        console.log(`     Resolution: ${torrentLink.torrent.resolution}`);
        console.log(`     Video Codec: ${torrentLink.torrent.videoCodec}`);
        console.log(`     Audio Codec: ${torrentLink.torrent.audioCodec}`);
        console.log(`     Duration: ${torrentLink.torrent.duration} seconds`);
      });
    }
    
    // Detailed genre information
    if (video.genres.length > 0) {
      console.log('\n🎭 Genre Details:');
      video.genres.forEach((genreLink, index) => {
        console.log(`   Genre ${index + 1}:`);
        console.log(`     ID: ${genreLink.genre.id}`);
        console.log(`     Name: ${genreLink.genre.name}`);
        console.log(`     TMDB ID: ${genreLink.genre.tmdbId}`);
      });
    }
    
    // Check TMDB data storage
    console.log('\n🎬 Checking TMDB Data Storage...');
    
    // Check if TMDB data exists in the storage tables
    const tmdbMovieDetails = await prisma.$queryRaw`
      SELECT * FROM "TMDBMovieDetails" 
      WHERE "tmdbId" = ${video.tmdbId}
    `;
    
    const tmdbTVCredits = await prisma.$queryRaw`
      SELECT * FROM "TMDBTVCredits" 
      WHERE "tmdbId" = ${video.tmdbId}
    `;
    
    const tmdbMovieCredits = await prisma.$queryRaw`
      SELECT * FROM "TMDBMovieCredits" 
      WHERE "tmdbId" = ${video.tmdbId}
    `;
    
    console.log(`   TMDB Movie Details: ${tmdbMovieDetails.length} records`);
    console.log(`   TMDB TV Credits: ${tmdbTVCredits.length} records`);
    console.log(`   TMDB Movie Credits: ${tmdbMovieCredits.length} records`);
    
    // Check translations
    if (video.translations.length > 0) {
      console.log('\n🌍 Translation Details:');
      video.translations.forEach((translation, index) => {
        console.log(`   Translation ${index + 1}:`);
        console.log(`     Language: ${translation.language}`);
        console.log(`     Title: ${translation.title}`);
        console.log(`     Overview: ${translation.overview ? translation.overview.substring(0, 100) + '...' : 'N/A'}`);
      });
    }
    
    console.log('\n' + '='.repeat(60));
    
  } catch (error) {
    console.error('❌ Error debugging video data:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Run the debug function
debugVideoData().catch(console.error);