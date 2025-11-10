# Backend-Frontend Integration Guide

## Overview
This document outlines the integration between the Reely frontend and your backend API, replacing all IMDb dependencies with your backend services.

## Current Architecture Analysis

### Frontend Dependencies (To be replaced)
1. **TMDB API** - Used for movie/series metadata, search, and details
2. **IMDb Rating API** - Used for IMDb ratings (external services)
3. **External streaming endpoints** - Currently uses `STREAMING_MOVIES_API_URL` for video playback

### Backend Capabilities (Available)
1. **Video Management** - Full CRUD operations with TMDB enrichment, local database search, public/private management, categorization (trending/popular/top-rated)
2. **Search** - TMDB-based search through backend proxy, external TMDB access without auth
3. **Torrent Management** - Magnet link and torrent file support, metadata extraction, voting system
4. **User Management** - Authentication and video ownership
5. **Comprehensive TMDB Data** - Multi-language support, complete metadata, similar/recommendations

## API Mapping

### 1. Search and Discovery

#### Current Frontend (TMDB API)
```typescript
// services/movies.ts
getPopularMovies() -> GET /movie/popular
getLatestTrendingMovies() -> GET /trending/movie/day
getAllTimeTopRatedMovies() -> GET /movie/top_rated
getTrendingMediaForHeroSlider() -> GET /trending/all/week

// services/series.ts
getPopularSeries() -> GET /tv/popular
getLatestTrendingSeries() -> GET /trending/tv/day
getAllTimeTopRatedSeries() -> GET /tv/top_rated
```

#### Backend Replacement
```typescript
// New backend endpoints to use
GET /api/videos/search?query=&type=movie|tv|multi&page=1
GET /api/videos (public videos - can be used for trending/popular)
GET /api/videos/trending?type=movie|tv&page=1
GET /api/videos/popular?type=movie|tv&page=1
GET /api/videos/top-rated?type=movie|tv&page=1
// Alternative public TMDB endpoints (no auth required)
GET /api/imdb/public/search?query=&type=movie|tv&page=1
GET /api/imdb/public/movie/:tmdbId
GET /api/imdb/public/tv/:tmdbId
```

**Implementation Strategy:**
- Use backend search endpoint with empty query for "popular" content
- Filter by type (movie/tv) for category-specific listings
- Use pagination for infinite scroll
- Map backend video data to frontend Movie/Series types

### 2. Movie/Series Details

#### Current Frontend
```typescript
// services/movies.ts
getMovieDetailsById(id) -> GET /movie/{id}
getMovieCreditsById(id) -> GET /movie/{id}/credits
getSimilarMoviesById(id) -> GET /movie/{id}/similar
getRecommendedMoviesById(id) -> GET /movie/{id}/recommendations

// services/series.ts
getSeriesDetailsById(id) -> GET /tv/{id}
getSeriesCreditsById(id) -> GET /tv/{id}/credits
getSimilarSeriesById(id) -> GET /tv/{id}/similar
getRecommendedSeriesById(id) -> GET /tv/{id}/recommendations
```

#### Backend Replacement
```typescript
// Backend provides comprehensive data in single request
GET /api/videos/{id} (includes all metadata, credits, etc.)
```

**Implementation Strategy:**
- Backend already includes comprehensive TMDB data in video object
- Single API call replaces multiple TMDB calls
- Data includes: details, credits, genres, production info, etc.

### 3. IMDb Ratings (External -> Internal)

#### Current Frontend
```typescript
// actions/imdb-rating.ts
getIMDbRating(imdbId) -> External IMDb APIs
getIMDbRatingFromSuggestion(imdbId) -> v2.sg.media-imdb.com + imdb.com scraping
```

#### Backend Replacement
```typescript
// Backend stores voteAverage from TMDB
GET /api/videos/{id} -> video.voteAverage (replaces IMDb rating)
```

**Implementation Strategy:**
- Replace IMDb rating display with TMDB voteAverage
- Update UI components to show "TMDB Rating" instead of "IMDb Rating"
- Remove all external IMDb API calls

### 4. Video Streaming

#### Current Frontend
```typescript
// components/media/details-hero.tsx
// Uses STREAMING_MOVIES_API_URL for iframe src
// Expected endpoints: /movie/{tmdbId} or /tv/{tmdbId}/{season}/{episode}
```

#### Backend Replacement
```typescript
// Backend provides torrent links for streaming
GET /api/videos/{id} -> video.torrents[] (array of magnet links)
```

**Implementation Strategy:**
- Replace iframe approach with torrent-based streaming
- Use WebTorrent or similar client-side library
- Select best quality torrent from video.torrents array
- Maintain same UI/UX with different underlying technology

## Data Type Mapping

### Frontend Types → Backend Schema

#### Movie/Series List Item
```typescript
// Frontend Movie/Series types
interface Movie {
  id: number;                    // -> video.tmdbId
  title: string;                   // -> video.title
  overview: string;                // -> video.description
  poster_path: string;             // -> video.posterPath
  backdrop_path: string;           // -> video.backdropPath
  release_date: string;            // -> video.releaseDate (movie) / video.firstAirDate (tv)
  vote_average: number;            // -> video.voteAverage
  vote_count: number;              // -> video.voteCount
  genre_ids: number[];             // -> video.genres[]
  media_type: 'movie' | 'tv';      // -> video.mediaType
  popularity: number;              // -> video.popularity
  original_language: string;       // -> video.originalLanguage
  adult: boolean;                   // -> video.adult
}
```

#### Movie/Series Details
```typescript
// Frontend MovieDetails/SeriesDetails
interface MovieDetails {
  // Basic info (mapped from video object)
  id: number;                      // -> video.tmdbId
  title: string;                   // -> video.title
  overview: string;                // -> video.description
  poster_path: string;             // -> video.posterPath
  backdrop_path: string;           // -> video.backdropPath
  release_date: string;            // -> video.releaseDate
  vote_average: number;            // -> video.voteAverage
  vote_count: number;              // -> video.voteCount
  runtime: number;                 // -> video.runtime
  status: string;                  // -> video.status
  tagline: string;                 // -> video.tagline
  budget: number;                  // -> video.budget
  revenue: number;                   // -> video.revenue
  homepage: string;                // -> video.homepage
  original_language: string;       // -> video.originalLanguage
  imdb_id: string;                 // -> video.imdbId
  
  // Complex objects (mapped from related tables)
  genres: MovieGenre[];            // -> video.videoGenres[]
  production_companies: Company[]; // -> video.videoProductionCompanies[]
  production_countries: Country[]; // -> video.videoProductionCountries[]
  spoken_languages: Language[];    // -> video.videoSpokenLanguages[]
  
  // Credits (mapped from video.credits[])
  credits: Credit;                 // -> video.credits[] (filtered by cast/crew)
}
```

### Backend Video Object Structure
```typescript
// Backend Video Schema (simplified for frontend)
interface BackendVideo {
  id: number;                      // Internal video ID
  tmdbId: number;                  // TMDB ID for external references
  imdbId: string;                   // IMDb ID
  mediaType: 'movie' | 'tv';       // Media type
  title: string;                    // Title/name
  description: string;               // Overview/description
  posterPath: string;               // Poster image path
  backdropPath: string;             // Backdrop image path
  releaseDate: string;              // Movie release date
  firstAirDate: string;             // TV first air date
  voteAverage: number;              // TMDB rating
  voteCount: number;                 // Number of votes
  runtime: number;                   // Runtime in minutes
  status: string;                     // Release status
  tagline: string;                    // Marketing tagline
  budget: number;                     // Production budget
  revenue: number;                    // Box office revenue
  homepage: string;                  // Official website
  originalLanguage: string;           // Original language
  adult: boolean;                     // Adult content flag
  
  // Related data (included in Prisma queries)
  genres: Genre[];                    // videoGenres relation
  productionCompanies: Company[];     // videoProductionCompanies relation
  productionCountries: Country[];     // videoProductionCountries relation
  spokenLanguages: Language[];        // videoSpokenLanguages relation
  credits: Credit[];                  // videoCredits relation
  torrents: Torrent[];              // videoTorrentLinks relation
  
  // TV specific
  numberOfEpisodes: number;           // Total episodes
  numberOfSeasons: number;           // Total seasons
  seasons: Season[];                  // seasons relation
}
```

## Implementation Steps

### Phase 1: Configuration Updates
1. **Update Environment Variables**
   ```bash
   # Replace TMDB API configuration
   NEXT_PUBLIC_TMDB_BASEURL -> Remove
   TMDB_API_KEY -> Remove
   
   # Add backend API configuration
   NEXT_PUBLIC_BACKEND_API_URL=http://localhost:3000/api
   NEXT_PUBLIC_STREAMING_API_URL=http://localhost:3000/api/videos
   ```

2. **Update Constants**
   ```typescript
   // lib/constants.ts
   export const BACKEND_API_URL = process.env.NEXT_PUBLIC_BACKEND_API_URL;
   export const STREAMING_API_URL = process.env.NEXT_PUBLIC_STREAMING_API_URL;
   ```

### Phase 2: Service Layer Updates
1. **Create Backend Service**
   ```typescript
   // services/backend.ts
   export const backendService = {
     searchVideos: (query, type, page) =>
       fetchClient.get(`${BACKEND_API_URL}/videos/search`, { query, type, page }),
     
     getVideo: (id) =>
       fetchClient.get(`${BACKEND_API_URL}/videos/${id}`),
     
     getPublicVideos: (page) =>
       fetchClient.get(`${BACKEND_API_URL}/videos`, { page }),
   };
   ```

2. **Update Movie Service**
   ```typescript
   // services/movies.ts
   const getPopularMovies = async (params: Param = {}) => {
     // Use backend search with empty query and movie filter
     const response = await backendService.searchVideos('', 'movie', params.page || 1);
     return mapBackendVideosToMovies(response.results);
   };
   ```

### Phase 3: Type Updates
1. **Update Frontend Types**
   ```typescript
   // Update Movie/Series types to work with backend data
   interface Movie {
     // Keep same interface but map from backend video object
   }
   ```

2. **Create Mapping Functions**
   ```typescript
   // utils/backend-mappers.ts
   export function mapBackendVideoToMovie(video: BackendVideo): Movie {
     return {
       id: video.tmdbId,
       title: video.title,
       overview: video.description,
       poster_path: video.posterPath,
       backdrop_path: video.backdropPath,
       release_date: video.releaseDate,
       vote_average: video.voteAverage,
       vote_count: video.voteCount,
       genre_ids: video.genres.map(g => g.id),
       media_type: video.mediaType,
       popularity: video.popularity,
       original_language: video.originalLanguage,
       adult: video.adult,
     };
   }
   ```

### Phase 4: UI Component Updates
1. **Update Hero Components**
   ```typescript
   // components/media/details-hero.tsx
   // Replace iframe with torrent player
   ```

2. **Update Rating Display**
   ```typescript
   // components/hero-rates-info.tsx
   // Replace "IMDb" with "TMDB" in labels
   ```

## Required Backend Endpoints

### Current Backend Endpoints (Available)
- `GET /api/videos` - List public videos
- `GET /api/videos/search?query=&type=&page=` - Search videos
- `GET /api/videos/:id` - Get video details with all metadata
- `POST /api/videos` - Create new video (authenticated)
- `POST /api/videos/:id/torrents` - Add magnet link
- `POST /api/videos/:id/torrents/batch` - Add multiple magnet links
- `POST /api/videos/:id/torrents/upload` - Upload torrent file

### Additional Endpoints Added
- `GET /api/videos/trending?type=&page=` - Get trending videos (sorts by creation date, newest first)
- `GET /api/videos/popular?type=&page=` - Get popular videos (sorts by vote average, highest first)
- `GET /api/videos/top-rated?type=&page=` - Get top-rated videos (minimum 100 votes, sorted by rating)
- `GET /api/videos/:id/similar` - Get similar videos (same media type, genre overlap)
- `GET /api/videos/:id/recommendations` - Get recommendations (same media type, rating + popularity)
- `GET /api/videos/search?query=&type=&page=` - Search videos (local database search by title, description, IMDb ID)

### Public TMDB Endpoints (No Auth Required)
- `GET /api/imdb/public/search?query=&type=&page=` - Public search IMDb for movies and TV shows
- `GET /api/imdb/public/movie/:tmdbId` - Public get movie details by TMDB ID
- `GET /api/imdb/public/movie/:tmdbId/credits` - Public get movie credits by TMDB ID
- `GET /api/imdb/public/tv/:tmdbId` - Public get TV show details by TMDB ID
- `GET /api/imdb/public/tv/:tmdbId/credits` - Public get TV show credits by TMDB ID
- `GET /api/imdb/public/find/:imdbId` - Public find TMDB content by IMDb ID

## Testing Strategy

1. **Unit Tests** - Test mapping functions
2. **Integration Tests** - Test API calls and responses
3. **E2E Tests** - Test complete user flows
4. **Performance Tests** - Ensure backend performance meets frontend requirements

## Migration Timeline

### Week 1: Foundation
- Configuration updates
- Backend service creation
- Basic type mapping

### Week 2: Core Features
- Search and listing pages
- Details pages
- Video playback integration

### Week 3: Polish
- Error handling
- Performance optimization
- User testing

### Week 4: Deployment
- Production deployment
- Monitoring setup
- Documentation updates

## Success Metrics

- ✅ All TMDB API calls replaced with backend calls
- ✅ IMDb rating dependencies removed
- ✅ Video streaming working with torrent links
- ✅ Search functionality maintained
- ✅ User experience preserved or improved
- ✅ Performance meets or exceeds current levels