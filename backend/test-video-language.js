const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function testVideoLanguageAssignment() {
  try {
    console.log('Testing video language assignment...');
    
    // Test with The Matrix (tmdbId: 603)
    const tmdbId = 603;
    const mediaType = 'movie';
    
    // Check videos for all languages
    const languages = ['ru-RU', 'uk-UK', 'en-US'];
    
    for (const language of languages) {
      console.log(`\n=== Checking videos for ${language} ===`);
      
      const videos = await prisma.tMDBVideo.findMany({
        where: {
          tmdbId,
          lang: language
        },
        select: {
          videoId: true,
          name: true,
          language: true,
          country: true,
          type: true,
          site: true
        },
        orderBy: {
          name: 'asc'
        }
      });
      
      console.log(`Videos for ${language}: ${videos.length}`);
      
      if (videos.length > 0) {
        console.log('First 3 videos:');
        videos.slice(0, 3).forEach((video, index) => {
          console.log(`  ${index + 1}. ${video.name} (${video.type}) - lang: ${video.language}, country: ${video.country}`);
        });
        
        // Check language distribution
        const langDistribution = {};
        videos.forEach(video => {
          const videoLang = video.language || 'null';
          langDistribution[videoLang] = (langDistribution[videoLang] || 0) + 1;
        });
        
        console.log('Language distribution:');
        Object.entries(langDistribution).forEach(([lang, count]) => {
          console.log(`  ${lang}: ${count} videos`);
        });
      }
    }
    
    // Check if there are videos with wrong language assignments
    console.log('\n=== Checking for potential issues ===');
    
    const allVideos = await prisma.tMDBVideo.findMany({
      where: { tmdbId },
      select: {
        lang: true,
        language: true,
        videoId: true,
        name: true
      }
    });
    
    const issues = [];
    allVideos.forEach(video => {
      const dbLang = video.lang; // Our database language field
      const videoLang = video.language; // TMDB's iso_639_1 field
      
      if (videoLang && dbLang) {
        const dbLangCode = dbLang.split('-')[0].toLowerCase();
        const videoLangCode = videoLang.toLowerCase();
        
        if (dbLangCode !== videoLangCode && videoLangCode !== 'en') {
          issues.push({
            videoId: video.videoId,
            name: video.name,
            dbLang,
            videoLang,
            issue: `Language mismatch: DB=${dbLang}, Video=${videoLang}`
          });
        }
      }
    });
    
    if (issues.length > 0) {
      console.log(`Found ${issues.length} potential language mismatches:`);
      issues.slice(0, 5).forEach(issue => {
        console.log(`  ${issue.name}: ${issue.issue}`);
      });
    } else {
      console.log('No language mismatches found!');
    }
    
    console.log('\n=== Summary ===');
    console.log(`Total videos in database: ${allVideos.length}`);
    console.log('Video language assignment test completed.');
    
  } catch (error) {
    console.error('Error during test:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testVideoLanguageAssignment();