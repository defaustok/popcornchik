// Test script to verify Ukrainian language handling

function parseUkrainianLanguage(language) {
  let iso6391;
  let iso31661;
  
  if (language) {
    // Handle Ukrainian language variants
    if (language.toLowerCase().startsWith('uk-')) {
      iso6391 = 'uk';
      // Extract region from uk-UA or uk-UK
      const region = language.split('-')[1];
      iso31661 = region === 'UK' ? 'GB' : region; // Convert UK to GB (ISO 3166-1 alpha-2)
    } else {
      const [lang, region] = language.split('-');
      iso6391 = lang;
      iso31661 = region;
    }
  }
  
  return { iso6391, iso31661 };
}

function filterUkrainianVideos(videos, iso6391, iso31661) {
  // For Ukrainian language variants, be more flexible with region matching
  if (iso6391 === 'uk') {
    // First try to find videos with exact region match
    let ukrainianVideos = videos.filter((v) => v.iso6391 === 'uk');
    
    if (iso31661 && ukrainianVideos.length > 0) {
      const exactRegionMatch = ukrainianVideos.filter((v) => v.iso31661 === iso31661);
      if (exactRegionMatch.length > 0) {
        return exactRegionMatch;
      } else {
        // If no exact region match, fall back to any Ukrainian videos
        // Try UA region first (most common for Ukrainian content)
        const uaVideos = ukrainianVideos.filter((v) => v.iso31661 === 'UA');
        if (uaVideos.length > 0) {
          return uaVideos;
        } else {
          // Fall back to any Ukrainian videos regardless of region
          return ukrainianVideos;
        }
      }
    } else {
      // No region specified, return all Ukrainian videos
      return ukrainianVideos;
    }
  }
  
  return [];
}

// Test cases
const testCases = [
  'uk-UA',
  'uk-UK', 
  'uk',
  'en-US'
];

console.log('Testing Ukrainian language parsing:');
testCases.forEach(lang => {
  const parsed = parseUkrainianLanguage(lang);
  console.log(`${lang} -> iso6391: ${parsed.iso6391}, iso31661: ${parsed.iso31661}`);
});

// Test video filtering
const mockVideos = [
  { iso6391: 'uk', iso31661: 'UA', name: 'Ukrainian UA trailer' },
  { iso6391: 'uk', iso31661: 'GB', name: 'Ukrainian UK trailer' },
  { iso6391: 'uk', iso31661: null, name: 'Generic Ukrainian trailer' },
  { iso6391: 'en', iso31661: 'US', name: 'English trailer' }
];

console.log('\nTesting video filtering:');
console.log('Available videos:', mockVideos);

['uk-UA', 'uk-UK', 'uk'].forEach(lang => {
  const { iso6391, iso31661 } = parseUkrainianLanguage(lang);
  const filtered = filterUkrainianVideos(mockVideos, iso6391, iso31661);
  console.log(`\n${lang} (iso6391: ${iso6391}, iso31661: ${iso31661}):`);
  console.log('Filtered videos:', filtered.map(v => v.name));
});