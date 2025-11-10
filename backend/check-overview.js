const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function checkMovieData() {
  const movie = await prisma.video.findUnique({
    where: { id: 58 },
    include: {
      translations: {
        include: { translation: true }
      }
    }
  });
  
  console.log('Movie overview:', movie?.overview);
  console.log('Movie originalLanguage:', movie?.originalLanguage);
  console.log('Translations available:', movie?.translations?.length);
  if (movie?.translations?.length > 0) {
    console.log('First translation overview:', movie.translations[0].translation?.overview);
    console.log('Translation language:', movie.translations[0].translation?.iso6391, movie.translations[0].translation?.iso31661);
  }
}

checkMovieData().then(() => prisma.$disconnect()).catch(console.error);