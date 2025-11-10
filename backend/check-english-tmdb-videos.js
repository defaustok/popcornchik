const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function checkEnglishTMDBVideos() {
  try {
    // Check English TMDB videos
    const englishVideos = await prisma.tMDBVideo.findMany({
      where: {
        lang: 'en-US'
      },
      select: {
        tmdbId: true,
        title: true,
        name: true,
        originalTitle: true,
        originalName: true,
        mediaType: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    });

    console.log('🎬 English (en-US) TMDB Video records:');
    englishVideos.forEach((video, index) => {
      console.log(`${index + 1}. TMDB ID: ${video.tmdbId}`);
      console.log(`   Media Type: ${video.mediaType}`);
      console.log(`   Title: "${video.title}"`);
      console.log(`   Name: "${video.name}"`);
      console.log(`   Original Title: "${video.originalTitle}"`);
      console.log(`   Original Name: "${video.originalName}"`);
      console.log(`   Created: ${video.createdAt}`);
      console.log('');
    });

    if (englishVideos.length === 0) {
      console.log('❌ No English (en-US) TMDB Video records found!');
      
      // Check what languages are available
      const languages = await prisma.tMDBVideo.groupBy({
        by: ['lang'],
        _count: {
          lang: true
        }
      });
      
      console.log('📊 Available languages in TMDB Video:');
      languages.forEach(lang => {
        console.log(`- ${lang.lang}: ${lang._count.lang} records`);
      });
    }

  } catch (error) {
    console.error('❌ Error checking English TMDB videos:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkEnglishTMDBVideos();