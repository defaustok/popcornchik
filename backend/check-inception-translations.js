const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function checkInceptionTranslations() {
  try {
    // Check translations for Inception (tmdbId: 27205)
    const translations = await prisma.tMDBTranslation.findMany({
      where: {
        tmdbId: 27205
      },
      orderBy: [
        { lang: 'asc' },
        { iso639_1: 'asc' }
      ]
    });

    console.log('🎬 Translations for Inception (tmdbId: 27205):');
    console.log(`Found ${translations.length} translations\n`);

    // Show first 20 translations as a sample
    const sampleTranslations = translations.slice(0, 20);
    sampleTranslations.forEach((translation, index) => {
      console.log(`${index + 1}. Language: ${translation.lang} (${translation.iso639_1})`);
      console.log(`   Name: "${translation.name}"`);
      console.log(`   English Name: "${translation.englishName}"`);
      console.log(`   Title: "${translation.title || 'null'}"`);
      console.log('');
    });

    if (translations.length > 20) {
      console.log(`... and ${translations.length - 20} more translations\n`);
    }

    // Check if any translations use "Unknown" vs English fallback
    const unknownTranslations = translations.filter(t => t.name === 'Unknown');
    const englishFallbackTranslations = translations.filter(t => 
      t.name !== 'Unknown' && t.name && (t.name.toLowerCase().includes('inception'))
    );

    console.log(`📊 Summary:`);
    console.log(`- Total translations: ${translations.length}`);
    console.log(`- Translations with "Unknown": ${unknownTranslations.length}`);
    console.log(`- Translations with English fallback (containing "Inception"): ${englishFallbackTranslations.length}`);
    
    if (unknownTranslations.length > 0) {
      console.log('\n❌ Sample "Unknown" translations:');
      unknownTranslations.slice(0, 5).forEach((t, i) => {
        console.log(`  ${i + 1}. ${t.lang} (${t.iso639_1}): "${t.name}"`);
      });
    }

    if (englishFallbackTranslations.length > 0) {
      console.log('\n✅ Sample English fallback translations:');
      englishFallbackTranslations.slice(0, 5).forEach((t, i) => {
        console.log(`  ${i + 1}. ${t.lang} (${t.iso639_1}): "${t.name}"`);
      });
    }

  } catch (error) {
    console.error('❌ Error checking Inception translations:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkInceptionTranslations();