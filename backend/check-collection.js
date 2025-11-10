const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function checkCollection() {
  const video = await prisma.video.findFirst({
    where: { id: 45 },
    include: {
      collection: {
        include: {
          translations: true
        }
      }
    }
  });
  
  if (video?.collection) {
    console.log('Collection:', video.collection.name);
    console.log('Translations:');
    video.collection.translations.forEach((t, i) => {
      console.log(`  ${i+1}. ${t.iso6391}-${t.iso31661}: '${t.name}'`);
    });
  }
  
  await prisma.$disconnect();
}

checkCollection().catch(console.error);