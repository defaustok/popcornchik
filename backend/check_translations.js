const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkTranslations() {
  const video = await prisma.video.findUnique({
    where: { tmdbId: 58 },
    include: {
      translations: {
        include: {
          translation: true
        }
      }
    }
  });
  
  console.log('Video found:', !!video);
  if (video) {
    console.log('Video overview:', video.overview);
    console.log('Translations count:', video.translations.length);
    video.translations.forEach((t, i) => {
      console.log(`Translation ${i+1}:`, {
        iso6391: t.translation?.iso6391,
        iso31661: t.translation?.iso31661,
        overview: t.translation?.overview?.substring(0, 100) + '...'
      });
    });
  }
  
  await prisma.$disconnect();
}

checkTranslations().catch(console.error);