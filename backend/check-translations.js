const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function checkTranslations() {
  try {
    console.log('🔍 Checking translations for video ID 45...\n');
    
    // Get video with translations
    const video = await prisma.video.findFirst({
      where: { id: 45 },
      include: {
        translations: {
          include: {
            translation: true
          }
        },
        collection: {
          include: {
            translations: true
          }
        },
        genres: {
          include: {
            genre: {
              include: {
                translations: true
              }
            }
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
    
    // Check video translations
    console.log('\n=== VIDEO TRANSLATIONS ===');
    video.translations.forEach((vt, index) => {
      const t = vt.translation;
      console.log(`${index + 1}. ${t.iso6391}-${t.iso31661}:`);
      console.log(`   Title: ${t.title || 'N/A'}`);
      console.log(`   Overview: ${t.overview ? t.overview.substring(0, 100) + '...' : 'N/A'}`);
      console.log(`   Tagline: ${t.tagline || 'N/A'}`);
    });
    
    // Check collection translations
    if (video.collection) {
      console.log('\n=== COLLECTION TRANSLATIONS ===');
      console.log(`Collection: ${video.collection.name}`);
      video.collection.translations.forEach((ct, index) => {
        console.log(`${index + 1}. ${ct.iso6391}-${ct.iso31661}: ${ct.name || 'N/A'}`);
      });
    }
    
    // Check genre translations
    console.log('\n=== GENRE TRANSLATIONS ===');
    video.genres.forEach((vg, index) => {
      console.log(`${index + 1}. Genre: ${vg.genre.name} (TMDB: ${vg.genre.tmdbId})`);
      console.log(`   Translations: ${vg.genre.translations.length}`);
      vg.genre.translations.forEach((gt, gtIndex) => {
        console.log(`   ${gtIndex + 1}. ${gt.iso6391}-${gt.iso31661}: ${gt.name}`);
      });
    });
    
    // Now test the actual API response formatting
    console.log('\n=== TESTING RU-RU LOCALIZATION ===');
    
    // Test with Russian language
    const ruTranslation = video.translations.find(vt => 
      vt.translation.iso6391 === 'ru' && vt.translation.iso31661 === 'RU'
    );
    
    if (ruTranslation) {
      console.log('✅ Found Russian translation:');
      console.log(`   Title: ${ruTranslation.translation.title}`);
      console.log(`   Overview: ${ruTranslation.translation.overview ? ruTranslation.translation.overview.substring(0, 100) + '...' : 'N/A'}`);
      console.log(`   Tagline: ${ruTranslation.translation.tagline}`);
    } else {
      console.log('❌ No Russian (ru-RU) translation found');
      
      // Check what Russian translations exist
      const ruTranslations = video.translations.filter(vt => 
        vt.translation.iso6391 === 'ru'
      );
      console.log(`   Found ${ruTranslations.length} Russian translations:`);
      ruTranslations.forEach((rt, index) => {
        console.log(`   ${index + 1}. ru-${rt.translation.iso31661}: ${rt.translation.title}`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error checking translations:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkTranslations().catch(console.error);