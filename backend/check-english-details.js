const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function checkEnglishDetails() {
  try {
    // Check English details for The Matrix (tmdbId: 603)
    const englishDetails = await prisma.tMDBVideo.findFirst({
      where: {
        tmdbId: 603,
        lang: 'en-US'
      }
    });

    console.log('🎬 English details for The Matrix (tmdbId: 603):');
    if (englishDetails) {
      console.log(`   Title: "${englishDetails.title}"`);
      console.log(`   Name: "${englishDetails.name}"`);
      console.log(`   Original Title: "${englishDetails.originalTitle}"`);
      console.log(`   Original Name: "${englishDetails.originalName}"`);
    } else {
      console.log('❌ No English details found');
    }

    // Also check if there are any TMDBTranslation records with en-US
    const englishTranslations = await prisma.tMDBTranslation.findMany({
      where: {
        tmdbId: 603,
        lang: 'en-US'
      }
    });

    console.log(`\n📋 Found ${englishTranslations.length} English translations:`);
    englishTranslations.forEach((translation, index) => {
      console.log(`${index + 1}. ISO: ${translation.iso639_1}-${translation.iso3166_1}`);
      console.log(`   Name: "${translation.name}"`);
      console.log(`   Title: "${translation.title || 'null'}"`);
    });

  } catch (error) {
    console.error('❌ Error checking English details:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkEnglishDetails();