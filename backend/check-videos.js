const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function checkVideos() {
  try {
    console.log('🔍 Checking videos for movie ID 45...\n');
    
    // Check videos stored for this movie
    const videos = await prisma.videoVideo.findMany({
      where: { videoId: 45 },
      select: { 
        id: true, 
        name: true, 
        iso6391: true, 
        iso31661: true,
        key: true,
        official: true,
        publishedAt: true,
        site: true,
        size: true,
        type: true
      }
    });
    
    console.log(`📹 Found ${videos.length} videos for movie ID 45:\n`);
    
    videos.forEach(v => {
      console.log(`ID: ${v.id}`);
      console.log(`Name: ${v.name}`);
      console.log(`Language: ${v.iso6391}-${v.iso31661}`);
      console.log(`Key: ${v.key}`);
      console.log(`Type: ${v.type}`);
      console.log(`Official: ${v.official}`);
      console.log(`Site: ${v.site}`);
      console.log(`Size: ${v.size}`);
      console.log(`Published: ${v.publishedAt}`);
      console.log('---');
    });
    
    // Check what languages are available
    const languages = await prisma.videoVideo.findMany({
      where: { videoId: 45 },
      select: { iso6391: true, iso31661: true },
      distinct: ['iso6391', 'iso31661']
    });
    
    console.log('\n🌍 Available languages:');
    languages.forEach(lang => {
      console.log(`  ${lang.iso6391}-${lang.iso31661}`);
    });
    
  } catch (error) {
    console.error('Error checking videos:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkVideos();