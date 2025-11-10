const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function checkVideo() {
  try {
    // Check the most recent video
    const video = await prisma.video.findFirst({
      orderBy: { createdAt: 'desc' }
    });
    
    if (video) {
      console.log('Most recent video:');
      console.log('ID:', video.id);
      console.log('Title:', video.title);
      console.log('IMDB ID:', video.imdbId);
      console.log('TMDB ID:', video.tmdbId);
      console.log('Media Type:', video.mediaType);
      console.log('Created At:', video.createdAt);
    } else {
      console.log('No videos found');
    }
    
    // Also check video with ID 17 specifically
    const video17 = await prisma.video.findUnique({
      where: { id: 17 }
    });
    
    if (video17) {
      console.log('\nVideo ID 17:');
      console.log('Title:', video17.title);
      console.log('IMDB ID:', video17.imdbId);
      console.log('TMDB ID:', video17.tmdbId);
      console.log('Media Type:', video17.mediaType);
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

checkVideo();