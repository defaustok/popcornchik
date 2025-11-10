const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function checkUkrainianGenres() {
  try {
    console.log('🔍 Checking Ukrainian genre translations for video ID 45...\n');
    
    // Get video with genre translations
    const video = await prisma.video.findFirst({
      where: { id: 45 },
      include: {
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
    
    console.log(`📊 Video: ${video.originalTitle}`);
    console.log(`🎬 Genres: ${video.genres.length}`);
    
    // Check Ukrainian genre translations
    console.log('\n=== UKRAINIAN GENRE TRANSLATIONS ===');
    video.genres.forEach((vg, index) => {
      console.log(`${index + 1}. Genre: ${vg.genre.name} (TMDB: ${vg.genre.tmdbId})`);
      
      const ukGenreTranslation = vg.genre.translations.find(t => 
        t.iso6391 === 'uk' && t.iso31661 === 'UA'
      );
      
      if (ukGenreTranslation) {
        console.log(`   ✅ Ukrainian: ${ukGenreTranslation.name}`);
      } else {
        console.log(`   ❌ No Ukrainian translation found`);
        
        // Show what translations exist
        console.log(`   Available translations:`);
        vg.genre.translations.forEach((gt, gtIndex) => {
          console.log(`     ${gtIndex + 1}. ${gt.iso6391}-${gt.iso31661}: ${gt.name}`);
        });
      }
    });
    
  } catch (error) {
    console.error('❌ Error checking genre translations:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkUkrainianGenres();