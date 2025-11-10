const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function checkPopularity() {
  try {
    // Check video ID 45 specifically
    const video = await prisma.video.findUnique({
      where: { id: 45 },
      select: {
        id: true,
        originalTitle: true,
        popularity: true,
        voteAverage: true,
        voteCount: true,
        tmdbId: true
      }
    });

    console.log('Video ID 45 data:');
    console.log(JSON.stringify(video, null, 2));

    // Check if there are any videos with popularity data
    const videosWithPopularity = await prisma.video.findMany({
      where: {
        popularity: { not: null }
      },
      select: {
        id: true,
        originalTitle: true,
        popularity: true,
        tmdbId: true
      },
      take: 5
    });

    console.log('\nVideos with popularity data (first 5):');
    console.log(JSON.stringify(videosWithPopularity, null, 2));

    // Check total count of videos with and without popularity
    const totalVideos = await prisma.video.count();
    const videosWithPopularityCount = await prisma.video.count({
      where: { popularity: { not: null } }
    });

    console.log(`\nTotal videos: ${totalVideos}`);
    console.log(`Videos with popularity: ${videosWithPopularityCount}`);
    console.log(`Videos without popularity: ${totalVideos - videosWithPopularityCount}`);

  } catch (error) {
    console.error('Error checking popularity:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkPopularity();