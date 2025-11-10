import { MovieDb } from 'moviedb-promise';

// Create a singleton instance of the TMDB client
let tmdbClient: MovieDb | null = null;

export const getTmdbClient = (): MovieDb => {
  if (!tmdbClient) {
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
      throw new Error('TMDB_API_KEY is not configured');
    }

    tmdbClient = new MovieDb(apiKey);
  }

  return tmdbClient;
};

// Export the client for direct use if needed
export const tmdb = getTmdbClient();
