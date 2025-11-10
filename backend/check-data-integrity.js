const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function checkDataIntegrity() {
  // Check videos that have Lord of the Rings collection but Frankenstein in title
  const videos = await prisma.video.findMany({
    where: {
      collectionId: 26 // Lord of the Rings collection
    },
    include: {
      collection: true,
      translations: { include: { translation: true } }
    }
  });
  
  console.log('Videos in Lord of the Rings collection:');
  videos.forEach(video => {
    console.log('ID:', video.id, 'Title:', video.originalTitle);
    const hasFrankensteinTranslation = video.translations.some(t => 
      t.translation.title.toLowerCase().includes('frankenstein') ||
      t.translation.overview.toLowerCase().includes('frankenstein')
    );
    if (hasFrankensteinTranslation) {
      console.log('  ⚠️  CONTAINS FRANKENSTEIN TRANSLATIONS!');
      const frankensteinTranslations = video.translations.filter(t => 
        t.translation.title.toLowerCase().includes('frankenstein') ||
        t.translation.overview.toLowerCase().includes('frankenstein')
      );
      frankensteinTranslations.forEach(t => {
        console.log('    -', t.translation.iso6391, ':', t.translation.title);
      });
    }
  });
  
  await prisma.$disconnect();
}

checkDataIntegrity().catch(console.error);