const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function applyDataFix() {
  console.log('🛠️  Applying data corruption fix...\n');
  
  try {
    // Step 1: Get all corrupted Frankenstein translations assigned to wrong videos
    const frankensteinTranslations = await prisma.translation.findMany({
      where: {
        OR: [
          { title: { contains: 'Frankenstein', mode: 'insensitive' } },
          { overview: { contains: 'Frankenstein', mode: 'insensitive' } }
        ]
      },
      include: {
        videos: {
          include: {
            video: true
          }
        }
      }
    });
    
    const corruptedAssignments = [];
    
    frankensteinTranslations.forEach(translation => {
      translation.videos.forEach(videoTranslation => {
        const video = videoTranslation.video;
        // Check if this translation is assigned to a non-Frankenstein video
        if (!video.originalTitle.toLowerCase().includes('frankenstein')) {
          corruptedAssignments.push({
            videoTranslationId: videoTranslation.id,
            videoId: video.id,
            videoTitle: video.originalTitle,
            translationId: translation.id,
            translationTitle: translation.title,
            language: translation.iso6391
          });
        }
      });
    });
    
    if (corruptedAssignments.length === 0) {
      console.log('✅ No corrupted assignments found!');
      return;
    }
    
    console.log(`Found ${corruptedAssignments.length} corrupted translation assignments`);
    
    // Step 2: Find the correct Frankenstein video
    const frankensteinVideo = await prisma.video.findFirst({
      where: {
        originalTitle: { contains: 'Frankenstein', mode: 'insensitive' }
      }
    });
    
    if (!frankensteinVideo) {
      console.log('❌ Could not find the correct Frankenstein video');
      return;
    }
    
    console.log(`Found correct Frankenstein video: ID ${frankensteinVideo.id} - "${frankensteinVideo.originalTitle}"`);
    
    // Step 3: Check if Frankenstein video already has these translations
    const existingFrankensteinTranslations = await prisma.videoTranslation.findMany({
      where: {
        videoId: frankensteinVideo.id
      },
      include: {
        translation: true
      }
    });
    
    const existingLanguages = new Set(existingFrankensteinTranslations.map(vt => vt.translation.iso6391));
    
    console.log(`Frankenstein video already has translations for languages: ${Array.from(existingLanguages).join(', ')}`);
    
    // Step 4: Fix the corrupted assignments
    let fixedCount = 0;
    let skippedCount = 0;
    
    for (const assignment of corruptedAssignments) {
      // Check if Frankenstein video already has a translation for this language
      if (existingLanguages.has(assignment.language)) {
        console.log(`⚠️  Skipping ${assignment.language}: Frankenstein video already has this translation`);
        
        // Delete the corrupted assignment
        await prisma.videoTranslation.delete({
          where: { id: assignment.videoTranslationId }
        });
        skippedCount++;
      } else {
        // Move the translation to the correct video
        await prisma.videoTranslation.update({
          where: { id: assignment.videoTranslationId },
          data: { videoId: frankensteinVideo.id }
        });
        console.log(`✅ Fixed ${assignment.language}: moved translation from "${assignment.videoTitle}" to "Frankenstein"`);
        fixedCount++;
      }
    }
    
    console.log(`\n📊 FIX SUMMARY:`);
    console.log(`   Total corrupted assignments: ${corruptedAssignments.length}`);
    console.log(`   Fixed (moved to Frankenstein): ${fixedCount}`);
    console.log(`   Deleted (duplicates): ${skippedCount}`);
    
    // Step 5: Verify the fix
    console.log(`\n🔍 Verifying the fix...`);
    
    const verification = await prisma.video.findUnique({
      where: { id: 58 }, // Lord of the Rings
      include: {
        translations: {
          include: {
            translation: true
          }
        }
      }
    });
    
    const frankensteinTranslationsAfterFix = verification.translations.filter(vt => 
      vt.translation.title?.toLowerCase().includes('frankenstein') ||
      vt.translation.overview?.toLowerCase().includes('frankenstein')
    );
    
    console.log(`   Lord of the Rings video now has ${frankensteinTranslationsAfterFix.length} Frankenstein translations (should be 0)`);
    
    const frankensteinVideoAfterFix = await prisma.video.findUnique({
      where: { id: frankensteinVideo.id },
      include: {
        translations: {
          include: {
            translation: true
          }
        }
      }
    });
    
    console.log(`   Frankenstein video now has ${frankensteinVideoAfterFix.translations.length} translations`);
    
    if (frankensteinTranslationsAfterFix.length === 0) {
      console.log(`\n✅ SUCCESS: Data corruption has been fixed!`);
    } else {
      console.log(`\n⚠️  WARNING: Some corrupted translations may still remain`);
    }
    
  } catch (error) {
    console.error('❌ Error applying fix:', error);
  } finally {
    await prisma.$disconnect();
  }
}

applyDataFix();