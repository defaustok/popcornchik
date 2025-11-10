const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient();

async function testMultiLanguage() {
  try {
    console.log('Testing multi-language implementation...');
    
    // Test with The Matrix (tmdbId: 603)
    const tmdbId = 603;
    const mediaType = 'movie';
    
    // Check if we have data for all languages
    const languages = ['ru-RU', 'uk-UK', 'en-US'];
    
    for (const language of languages) {
      console.log(`\n=== Checking ${language} ===`);
      
      // Check translations
      const translations = await prisma.tMDBTranslation.findMany({
        where: {
          tmdbId,
          lang: language
        }
      });
      
      console.log(`Translations for ${language}: ${translations.length}`);
      if (translations.length > 0) {
        console.log(`First translation name: ${translations[0].name}`);
        console.log(`First translation title: ${translations[0].title}`);
      }
      
      // Check video credits (cast)
      const castCredits = await prisma.tMDBVideoCredit.findMany({
        where: {
          tmdbId,
          lang: language,
          character: { not: null }
        }
      });
      
      console.log(`Cast credits for ${language}: ${castCredits.length}`);
      if (castCredits.length > 0) {
        console.log(`First cast member: ${castCredits[0].name} as ${castCredits[0].character}`);
      }
      
      // Check video credits (crew)
      const crewCredits = await prisma.tMDBVideoCredit.findMany({
        where: {
          tmdbId,
          lang: language,
          job: { not: null }
        }
      });
      
      console.log(`Crew credits for ${language}: ${crewCredits.length}`);
      if (crewCredits.length > 0) {
        console.log(`First crew member: ${crewCredits[0].name} - ${crewCredits[0].job}`);
      }
      
      // Check persons
      const persons = await prisma.tMDBPerson.findMany({
        where: {
          lang: language
        },
        take: 5
      });
      
      console.log(`Persons for ${language}: ${persons.length}`);
      if (persons.length > 0) {
        console.log(`First person: ${persons[0].name}`);
      }
    }
    
    console.log('\n=== Summary ===');
    console.log('Multi-language implementation test completed.');
    
  } catch (error) {
    console.error('Error during test:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testMultiLanguage();