const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function checkVideo() {
  const video = await prisma.video.findUnique({
    where: { id: 58 },
    include: {
      collection: true,
      genres: { include: { genre: true } },
      translations: { include: { translation: true } }
    }
  });
  
  console.log('Video 58:');
  console.log('ID:', video.id);
  console.log('Title:', video.originalTitle);
  console.log('TMDB ID:', video.tmdbId);
  console.log('Collection ID:', video.collectionId);
  console.log('Collection:', video.collection);
  console.log('Genres:', video.genres.map(g => g.genre.name));
  console.log('Translations:', video.translations.map(t => ({ lang: t.translation.iso6391, title: t.translation.title })));
  
  await prisma.$disconnect();
}

checkVideo().catch(console.error);