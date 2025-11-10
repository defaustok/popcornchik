# Migration Roadmap: From Direct TMDB/IMDb to Local Backend API

## Overview
This document outlines the detailed roadmap for migrating the new frontend from direct TMDB/IMDb API calls to using our local backend API that filters content based on our local database.

## Current Architecture Analysis

### Direct API Dependencies
The frontend currently makes direct calls to:
- **TMDB API**: All movie/TV data fetching (popular, trending, top-rated, search, details)
- **IMDb API**: Rating data (currently commented out but still referenced)

### Key Files Using Direct APIs

#### Service Layer (`/services/`)
- `movies.ts`: Popular, trending, top-rated movies, movie details
- `series.ts`: Popular, trending, top-rated TV shows, series details

#### Actions (`/actions/`)
- `search.ts`: Multi-search functionality
- `filter.ts`: Discover/filter movies and series
- `imdb-rating.ts`: IMDb rating fetching (currently disabled)

#### Configuration
- `lib/tmdbConfig.ts`: TMDB API configuration
- `lib/fetch-client.ts`: HTTP client for TMDB API

## Backend API Structure

Our local backend provides these endpoints:

### Movies Endpoints
```
GET /api/local-tmdb/movies/popular?page=1&language=en
GET /api/local-tmdb/movies/top-rated?page=1&language=en
GET /api/local-tmdb/movies/trending?page=1&language=en&timeWindow=week
GET /api/local-tmdb/movies/:id
```

### TV Shows Endpoints
```
GET /api/local-tmdb/tv/popular?page=1&language=en
GET /api/local-tmdb/tv/top-rated?page=1&language=en
GET /api/local-tmdb/tv/trending?page=1&language=en&timeWindow=week
GET /api/local-tmdb/tv/:id
```

### Search Endpoints
```
GET /api/local-tmdb/search?query=avengers&page=1&language=en
```

## Migration Strategy

### Phase 1: Environment Configuration
**Priority: HIGH**

1. **Update Environment Variables**
   ```env
   # Add new backend URL
   NEXT_PUBLIC_BACKEND_URL=http://localhost:3000
   
   # Keep TMDB config for images (still needed)
   NEXT_PUBLIC_TMDB_BASEURL=https://api.themoviedb.org/3
   TMDB_API_KEY=your_tmdb_api_key
   TMDB_HEADER_KEY=your_tmdb_header_key
   ```

2. **Create Backend Configuration**
   - New file: `lib/backendConfig.ts`
   - Handle API key authentication for backend
   - Configure base URLs and endpoints

### Phase 2: Create Backend Service Layer
**Priority: HIGH**

1. **Create Backend Fetch Client**
   ```typescript
   // lib/backend-fetch-client.ts
   export const backendFetchClient = {
     get: async <T>(endpoint: string, params?: Record<string, any>): Promise<T> => {
       // Implementation with proper auth headers
     }
   }
   ```

2. **Create Backend Services**
   ```typescript
   // services/backend-movies.ts
   export const getBackendPopularMovies = async (params: Param = {}) => {
     const url = `/api/local-tmdb/movies/popular`
     return backendFetchClient.get<MediaResponse>(url, params)
   }
   ```

### Phase 3: Service Layer Migration
**Priority: HIGH**

#### Movies Service (`services/movies.ts`)
- [ ] Update `getPopularMovies()` to use backend API
- [ ] Update `getAllTimeTopRatedMovies()` to use backend API  
- [ ] Update `getLatestTrendingMovies()` to use backend API
- [ ] Update `getTrendingMediaForHeroSlider()` to use backend API
- [ ] Update `getMovieDetailsById()` to use backend API
- [ ] Update `getMovieCreditsById()` to use backend API
- [ ] Update `getSimilarMoviesById()` to use backend API
- [ ] Update `getRecommendedMoviesById()` to use backend API

#### Series Service (`services/series.ts`)
- [ ] Update `getPopularSeries()` to use backend API
- [ ] Update `getAllTimeTopRatedSeries()` to use backend API
- [ ] Update `getLatestTrendingSeries()` to use backend API
- [ ] Update `getSeriesDetailsById()` to use backend API
- [ ] Update `getSeriesCreditsById()` to use backend API

#### Search Service
- [ ] Update `searchMovieAction()` to use backend search API

### Phase 4: Component Updates
**Priority: MEDIUM**

#### Rating Integration
- [ ] Update `HeroRatesInfos` component to handle new rating structure
- [ ] Ensure IMDb ratings are properly displayed from backend
- [ ] Update rating display logic in movie/series detail pages

#### Image Handling
- [ ] Verify image URLs still work with TMDB image service
- [ ] Update image configuration if needed

### Phase 5: Configuration Updates
**Priority: MEDIUM**

1. **Update API Configuration**
   - Modify `lib/tmdbConfig.ts` to support both APIs
   - Create unified configuration for image URLs
   - Handle API fallback strategies

2. **Environment Variable Updates**
   - Add backend-specific environment variables
   - Configure different environments (dev, staging, prod)

### Phase 6: Testing & Validation
**Priority: HIGH**

#### Functional Testing
- [ ] Test all movie listing endpoints
- [ ] Test all TV show listing endpoints
- [ ] Test search functionality
- [ ] Test detail pages
- [ ] Test image loading
- [ ] Test pagination
- [ ] Test language localization

#### Performance Testing
- [ ] Compare response times between direct TMDB and backend API
- [ ] Test caching behavior
- [ ] Verify filtering is working correctly

#### Integration Testing
- [ ] Test with different language settings
- [ ] Test error handling and fallbacks
- [ ] Test rate limiting scenarios

### Phase 7: Deployment Preparation
**Priority: MEDIUM**

#### Build Configuration
- [ ] Update build scripts for new environment variables
- [ ] Configure deployment pipelines
- [ ] Set up monitoring and logging

#### Documentation
- [ ] Update API documentation
- [ ] Create deployment guides
- [ ] Update troubleshooting guides

## Implementation Details

### Backend API Response Format
Our backend returns data in the same format as TMDB, ensuring minimal changes to frontend components:

```typescript
interface MediaResponse {
  page: number
  results: Movie[] | Series[]
  total_pages: number
  total_results: number
}
```

### Error Handling Strategy
- Implement proper error boundaries
- Add retry logic for failed requests
- Provide fallback to direct TMDB if backend is unavailable
- Add user-friendly error messages

### Caching Strategy
- Leverage Next.js caching for backend responses
- Implement proper cache headers
- Consider Redis caching for frequently accessed data

### Authentication
- Use API keys or JWT tokens for backend authentication
- Implement proper CORS handling
- Secure API endpoints

## Migration Checklist

### Pre-Migration
- [ ] Backend API is fully tested and deployed
- [ ] All endpoints are documented
- [ ] Performance benchmarks are established
- [ ] Error handling is implemented

### During Migration
- [ ] Feature flags for gradual rollout
- [ ] A/B testing capability
- [ ] Monitoring and alerting
- [ ] Rollback procedures

### Post-Migration
- [ ] Remove direct TMDB API calls (except for images)
- [ ] Clean up unused code
- [ ] Update documentation
- [ ] Monitor performance metrics

## Risk Mitigation

### Technical Risks
1. **Backend API Downtime**: Implement fallback to direct TMDB
2. **Performance Degradation**: Add caching and optimize queries
3. **Data Inconsistency**: Implement data validation and sync mechanisms

### Business Risks
1. **User Experience Impact**: Gradual rollout with monitoring
2. **Content Availability**: Ensure all content is available through backend
3. **Localization**: Verify language support works correctly

## Success Metrics

- **Performance**: Backend API response time < 500ms
- **Reliability**: 99.9% uptime for content endpoints
- **User Experience**: No degradation in page load times
- **Content Quality**: 100% of filtered content available
- **Error Rate**: < 1% for all API calls

## Timeline Estimate

- **Phase 1-2**: 2-3 days (Configuration & Backend Services)
- **Phase 3**: 3-4 days (Service Layer Migration)
- **Phase 4-5**: 2-3 days (Component & Configuration Updates)
- **Phase 6**: 2-3 days (Testing & Validation)
- **Phase 7**: 1-2 days (Deployment Preparation)

**Total Estimated Time: 10-15 days**

## Next Steps

1. Set up development environment with backend API
2. Create feature branch for migration work
3. Implement Phase 1 (Environment Configuration)
4. Begin Phase 2 (Backend Service Layer)
5. Test integration with existing components
6. Gradually migrate each service endpoint
7. Conduct thorough testing
8. Deploy to staging environment
9. Monitor and optimize performance
10. Deploy to production

This roadmap provides a comprehensive plan for migrating from direct TMDB/IMDb API calls to our local backend API while maintaining functionality and improving performance through local database filtering.