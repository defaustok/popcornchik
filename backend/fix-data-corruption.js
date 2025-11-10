const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function identifyCorruptedData() {
  console.log('🔍 Identifying corrupted translation data...\n');
  
  // Find all translations that contain 'Frankenstein'
  const frankensteinTranslations = await prisma.translation.findMany({
    where: {
      OR: [
        { title: { contains: 'Frankenstein', mode: 'insensitive' } },
        { overview: { contains: 'Frankenstein', mode: 'insensitive' } }
      ]
    },
    include: {
      videos: {
        include: {
          video: {
            include: {
              collection: true
            }
          }
        }
      }
    }
  });
  
  console.log(`Found ${frankensteinTranslations.length} translation records with 'Frankenstein':`);
  
  const corruptedData = [];
  
  frankensteinTranslations.forEach(translation => {
    translation.videos.forEach(videoTranslation => {
      const video = videoTranslation.video;
      const isCorrupted = !video.originalTitle.toLowerCase().includes('frankenstein');
      
      if (isCorrupted) {
        corruptedData.push({
          videoId: video.id,
          videoTitle: video.originalTitle,
          collectionName: video.collection?.name || 'none',
          translationId: translation.id,
          translationTitle: translation.title,
          language: translation.iso6391
        });
        
        console.log(`🚨 CORRUPTED DATA:`);
        console.log(`   Video ID: ${video.id}`);
        console.log(`   Original Title: ${video.originalTitle}`);
        console.log(`   Collection: ${video.collection?.name || 'none'}`);
        console.log(`   Corrupted Translation (${translation.iso6391}): ${translation.title}`);
        console.log(`   Translation ID: ${translation.id}`);
        console.log('');
      }
    });
  });
  
  console.log(`📊 SUMMARY:`);
  console.log(`   Total Frankenstein translations: ${frankensteinTranslations.length}`);
  console.log(`   Corrupted video-translation pairs: ${corruptedData.length}`);
  
  return corruptedData;
}

async function fixCorruptedData(corruptedData) {
  if (corruptedData.length === 0) {
    console.log('✅ No corrupted data found!');
    return;
  }
  
  console.log(`\n🔧 Fixing ${corruptedData.length} corrupted translation assignments...`);
  
  // Group by video to see the full picture
  const videosById = {};
  corruptedData.forEach(item => {
    if (!videosById[item.videoId]) {
      videosById[item.videoId] = {
        videoId: item.videoId,
        videoTitle: item.videoTitle,
        collectionName: item.collectionName,
        corruptedTranslations: []
      };
    }
    videosById[item.videoId].corruptedTranslations.push({
      translationId: item.translationId,
      translationTitle: item.translationTitle,
      language: item.language
    });
  });
  
  console.log('\nVideos with corrupted translations:');
  Object.values(videosById).forEach(video => {
    console.log(`\n🎬 ${video.videoTitle} (ID: ${video.videoId})`);
    console.log(`   Collection: ${video.collectionName}`);
    console.log(`   Corrupted translations:`);
    video.corruptedTranslations.forEach(trans => {
      console.log(`     - ${trans.language}: "${trans.translationTitle}" (ID: ${trans.translationId})`);
    });
  });
  
  // Find the correct Frankenstein video
  const frankensteinVideo = await prisma.video.findFirst({
    where: {
      originalTitle: { contains: 'Frankenstein', mode: 'insensitive' }
    },
    include: {
      translations: {
        include: {
          translation: true
        }
      }
    }
  });
  
  if (frankensteinVideo) {
    console.log(`\n✅ Found correct Frankenstein video:`);
    console.log(`   ID: ${frankensteinVideo.id}`);
    console.log(`   Title: ${frankensteinVideo.originalTitle}`);
    console.log(`   Collection: ${frankensteinVideo.collection?.name || 'none'}`);
    console.log(`   Existing translations: ${frankensteinVideo.translations.length}`);
  } else {
    console.log(`\n⚠️  Could not find a video with 'Frankenstein' in the title`);
  }
  
  return { videosById, frankensteinVideo };
}

async function main() {
  try {
    const corruptedData = await identifyCorruptedData();
    const analysis = await fixCorruptedData(corruptedData);
    
    if (analysis.frankensteinVideo) {
      console.log(`\n💡 SUGGESTED FIX:`);
      console.log(`   The corrupted translations should be moved from Lord of the Rings videos`);
      console.log(`   to the correct Frankenstein video (ID: ${analysis.frankensteinVideo.id})`);
      console.log(`   or deleted if they're duplicates.`);
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();