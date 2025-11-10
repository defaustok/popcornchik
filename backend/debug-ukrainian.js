const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function debugUkrainian() {
  try {
    console.log('🔍 Debugging Ukrainian translations for video ID 45...\n');
    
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
    
    console.log(`📊 Video: ${video.originalTitle}`);
    console.log(`🌍 Total translations: ${video.translations.length}`);
    
    // Find all Ukrainian translations
    console.log('\n=== ALL UKRAINIAN TRANSLATIONS ===');
    const ukTranslations = video.translations.filter(vt => 
      vt.translation.iso6391 === 'uk'
    );
    
    console.log(`Found ${ukTranslations.length} Ukrainian translations:`);
    ukTranslations.forEach((rt, index) => {
      console.log(`   ${index + 1}. uk-${rt.translation.iso31661}: "${rt.translation.title}"`);
    });
    
    // Test the lookup logic
    console.log('\n=== TESTING LOOKUP LOGIC ===');
    const testLanguage = 'uk-UK';
    console.log(`Testing with language: ${testLanguage}`);
    
    const [lang, region] = testLanguage.split('-');
    let iso6391 = lang;
    let iso31661 = region;
    
    console.log(`Parsed: iso6391=${iso6391}, iso31661=${iso31661}`);
    
    // Apply the special handling
    if (iso6391 === 'uk' && iso31661 === 'UA') {
      iso31661 = 'UK';
      console.log(`Applied special handling: iso31661 changed to UK`);
    }
    
    console.log(`Final: iso6391=${iso6391}, iso31661=${iso31661}`);
    
    // Test the lookup
    const translation = video.translations?.find((t) => {
      return t.translation?.iso6391 === iso6391 && (!iso31661 || t.translation?.iso31661 === iso31661);
    })?.translation;
    
    if (translation) {
      console.log(`✅ Found translation: "${translation.title}"`);
    } else {
      console.log(`❌ No translation found`);
      
      // Show what would match
      console.log(`Looking for: iso6391=${iso6391}, iso31661=${iso31661}`);
      console.log(`Available Ukrainian translations:`);
      ukTranslations.forEach((rt, index) => {
        console.log(`   uk-${rt.translation.iso31661}: "${rt.translation.title}"`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error debugging translations:', error);
  } finally {
    await prisma.$disconnect();
  }
}

debugUkrainian();