const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function checkDataScope() {
  console.log('Checking scope of data corruption...\n');
  
  // Check all videos that have Frankenstein in their translations
  const frankensteinTranslations = await prisma.videoTranslation.findMany({
    where: {
      OR: [
        { title: { contains: 'Frankenstein', mode: 'insensitive' } },
        { overview: { contains: 'Frankenstein', mode: 'insensitive' } }
      ]
    },
    include: {
      video: {
        include: {
          collection: true
        }
      },
      translation: true
    }
  });
  
  console.log(`Found ${frankensteinTranslations.length} translation records with 'Frankenstein':`);
  
  const corruptedVideos = new Set();
  frankensteinTranslations.forEach(ft => {
    const video = ft.video;
    const isCorrupted = !video.originalTitle.toLowerCase().includes('frankenstein');
    
    if (isCorrupted) {
      corruptedVideos.add(video.id);
      console.log(`\n🚨 CORRUPTED DATA:`);
      console.log(`   Video ID: ${video.id}`);
      console.log(`   Original Title: ${video.originalTitle}`);
      console.log(`   Collection: ${video.collection?.name || 'none'}`);
      console.log(`   Corrupted Translation (${ft.translation.iso6391}): ${ft.title}`);
    }
  });
  
  console.log(`\n📊 SUMMARY:`);
  console.log(`   Total Frankenstein translations: ${frankensteinTranslations.length}`);
  console.log(`   Corrupted videos: ${corruptedVideos.size}`);
  
  await prisma.$disconnect();
}

checkDataScope().catch(console.error);