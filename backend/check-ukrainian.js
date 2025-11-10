const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function checkUkrainian() {
  try {
    console.log('🔍 Checking Ukrainian (uk-UK) translations for video ID 45...\n');
    
    // Get video with translations
    const video = await prisma.video.findFirst({
      where: { id: 45 },
      include: {
        translations: {
          include: {
            translation: true
          }
        }
      }
    });
    
    if (!video) {
      console.log('❌ Video not found');
      return;
    }
    
    console.log(`📊 Video: ${video.originalTitle} (TMDB ID: ${video.tmdbId})`);
    console.log(`🌍 Total translations: ${video.translations.length}`);
    
    // Check Ukrainian translation specifically
    console.log('\n=== UKRAINIAN TRANSLATION CHECK ===');
    const ukTranslation = video.translations.find(vt => 
      vt.translation.iso6391 === 'uk' && vt.translation.iso31661 === 'UA'
    );
    
    if (ukTranslation) {
      console.log('✅ Found Ukrainian (uk-UA) translation:');
      console.log(`   Title: ${ukTranslation.translation.title}`);
      console.log(`   Overview: ${ukTranslation.translation.overview ? ukTranslation.translation.overview.substring(0, 100) + '...' : 'N/A'}`);
      console.log(`   Tagline: ${ukTranslation.translation.tagline}`);
    } else {
      console.log('❌ No Ukrainian (uk-UA) translation found');
      
      // Check what Ukrainian translations exist
      const ukTranslations = video.translations.filter(vt => 
        vt.translation.iso6391 === 'uk'
      );
      console.log(`   Found ${ukTranslations.length} Ukrainian translations:`);
      ukTranslations.forEach((rt, index) => {
        console.log(`   ${index + 1}. uk-${rt.translation.iso31661}: ${rt.translation.title}`);
      });
    }
    
    // Show all available translations for reference
    console.log('\n=== ALL TRANSLATIONS (first 10) ===');
    video.translations.slice(0, 10).forEach((vt, index) => {
      const t = vt.translation;
      console.log(`${index + 1}. ${t.iso6391}-${t.iso31661}: "${t.title || 'N/A'}"`);
    });
    
  } catch (error) {
    console.error('❌ Error checking translations:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkUkrainian();