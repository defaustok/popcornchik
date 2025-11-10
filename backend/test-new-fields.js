const { PrismaClient } = require('./generated/prisma');
const axios = require('axios');
require('dotenv').config({ path: '.env.local' });

const prisma = new PrismaClient();

async function testNewFields() {
  try {
    console.log('Testing new fields with The Matrix (ID: 603)...');
    
    // Fetch movie details from TMDB
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
      console.error('TMDB_API_KEY not found in environment');
      return;
    }

    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/603?api_key=${apiKey}&language=en-US`
    );
    
    const movieData = response.data;
    console.log('API Response fields:');
    console.log('- adult:', movieData.adult);
    console.log('- video:', movieData.video);
    console.log('- imdb_id:', movieData.imdb_id);
    console.log('- origin_country:', movieData.origin_country);
    console.log('- belongs_to_collection:', movieData.belongs_to_collection);

    // Create or update a video with the new fields
    let collection = null;
    if (movieData.belongs_to_collection) {
      collection = await prisma.collection.upsert({
        where: { tmdbId: movieData.belongs_to_collection.id },
        update: {
          name: movieData.belongs_to_collection.name,
          posterPath: movieData.belongs_to_collection.poster_path,
          backdropPath: movieData.belongs_to_collection.backdrop_path
        },
        create: {
          tmdbId: movieData.belongs_to_collection.id,
          name: movieData.belongs_to_collection.name,
          posterPath: movieData.belongs_to_collection.poster_path,
          backdropPath: movieData.belongs_to_collection.backdrop_path
        }
      });
      console.log('Collection created/updated:', collection.name);
    }

    // Create or update video
    const video = await prisma.video.upsert({
      where: { imdbId: movieData.imdb_id },
      update: {
        title: movieData.title,
        originalTitle: movieData.original_title,
        description: movieData.overview,
        releaseDate: movieData.release_date,
        posterPath: movieData.poster_path,
        backdropPath: movieData.backdrop_path,
        voteAverage: movieData.vote_average,
        voteCount: movieData.vote_count,
        popularity: movieData.popularity,
        runtime: movieData.runtime,
        status: movieData.status,
        tagline: movieData.tagline,
        budget: movieData.budget ? BigInt(movieData.budget) : null,
        revenue: movieData.revenue ? BigInt(movieData.revenue) : null,
        homepage: movieData.homepage,
        originalLanguage: movieData.original_language,
        spokenLanguages: movieData.spoken_languages || [],
        productionCountries: movieData.production_countries || [],
        genres: movieData.genres || [],
        // New fields
        adult: movieData.adult || false,
        video: movieData.video || false,
        originCountry: movieData.origin_country || [],
        imdbId: movieData.imdb_id,
        collectionId: collection?.id
      },
      create: {
        title: movieData.title,
        originalTitle: movieData.original_title,
        description: movieData.overview,
        releaseDate: movieData.release_date,
        posterPath: movieData.poster_path,
        backdropPath: movieData.backdrop_path,
        voteAverage: movieData.vote_average,
        voteCount: movieData.vote_count,
        popularity: movieData.popularity,
        runtime: movieData.runtime,
        status: movieData.status,
        tagline: movieData.tagline,
        budget: movieData.budget ? BigInt(movieData.budget) : null,
        revenue: movieData.revenue ? BigInt(movieData.revenue) : null,
        homepage: movieData.homepage,
        originalLanguage: movieData.original_language,
        spokenLanguages: movieData.spoken_languages || [],
        productionCountries: movieData.production_countries || [],
        genres: movieData.genres || [],
        tmdbId: 603,
        ownerId: 1, // Default owner
        isPublic: true,
        // New fields
        adult: movieData.adult || false,
        video: movieData.video || false,
        originCountry: movieData.origin_country || [],
        imdbId: movieData.imdb_id,
        collectionId: collection?.id
      }
    });

    console.log('\nVideo created/updated successfully!');
    console.log('Video ID:', video.id);
    console.log('Title:', video.title);
    console.log('New fields saved:');
    console.log('- adult:', video.adult);
    console.log('- video:', video.video);
    console.log('- imdbId:', video.imdbId);
    console.log('- originCountry:', video.originCountry);
    console.log('- collectionId:', video.collectionId);

    // Verify the collection relationship
    if (video.collectionId) {
      const videoWithCollection = await prisma.video.findUnique({
        where: { id: video.id },
        include: { collection: true }
      });
      console.log('\nCollection relationship:');
      console.log('Collection name:', videoWithCollection.collection.name);
      console.log('Collection tmdbId:', videoWithCollection.collection.tmdbId);
    }

  } catch (error) {
    console.error('Error testing new fields:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testNewFields();