const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function checkExistingVideos() {
  try {
    // Check all videos with TMDB IDs
    const videos = await prisma.video.findMany({
      where: {
        tmdbId: {
          not: null
        }
      },
      select: {
        id: true,
        title: true,
        imdbId: true,
        tmdbId: true,
        mediaType: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    });

    console.log('🎬 Videos with TMDB IDs (most recent 10):');
    videos.forEach((video, index) => {
      console.log(`${index + 1}. ID: ${video.id}`);
      console.log(`   Title: "${video.title}"`);
      console.log(`   IMDb ID: ${video.imdbId}`);
      console.log(`   TMDB ID: ${video.tmdbId}`);
      console.log(`   Media Type: ${video.mediaType}`);
      console.log(`   Created: ${video.createdAt}`);
      console.log('');
    });

    // Check TMDB videos table
    const tmdbVideos = await prisma.tMDBVideo.findMany({
      take: 5,
      orderBy: {
        createdAt: 'desc'
      }
    });

    console.log('📊 Recent TMDB Video records:');
    tmdbVideos.forEach((video, index) => {
      console.log(`${index + 1}. TMDB ID: ${video.tmdbId}`);
      console.log(`   Language: ${video.lang}`);
      console.log(`   Title: "${video.title}"`);
      console.log(`   Name: "${video.name}"`);
      console.log('');
    });

  } catch (error) {
    console.error('❌ Error checking videos:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkExistingVideos();