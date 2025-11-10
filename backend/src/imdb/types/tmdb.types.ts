import {
  MovieResponse,
  ShowResponse,
  Person,
  Keyword,
  Video,
  Translation,
  MovieAlternativeTitlesResponse,
  ShowAlternativeTitlesResponse,
  ExternalId,
  WatchProvider,
  MovieKeywordResponse,
  TvKeywordsResponse,
  MovieTranslationsResponse,
  TvTranslationsResponse,
  VideosResponse,
  WatchProviderResponse,
  MovieExternalIdsResponse,
  TvExternalIdsResponse,
  MovieRecommendationsResponse,
  MovieReviewsResponse,
  TvReviewsResponse,
  SimilarMovieResponse,
  TvSimilarShowsResponse,
} from 'moviedb-promise';

// Define missing types that were being imported but don't exist in moviedb-promise
export interface TMDBSearchResponse {
  page: number;
  results: any[];
  total_pages: number;
  total_results: number;
}

export interface TMDBMovieSearchResult {
  id: number;
  title?: string;
  original_title?: string;
  overview?: string;
  release_date?: string;
  poster_path?: string;
  backdrop_path?: string;
  vote_average?: number;
  vote_count?: number;
  popularity?: number;
  genre_ids?: number[];
  media_type?: string;
}

export interface TMDBTVSearchResult {
  id: number;
  name?: string;
  original_name?: string;
  overview?: string;
  first_air_date?: string;
  poster_path?: string;
  backdrop_path?: string;
  vote_average?: number;
  vote_count?: number;
  popularity?: number;
  genre_ids?: number[];
  media_type?: string;
}

export interface TMDBFindResponse {
  movie_results?: any[];
  tv_results?: any[];
  person_results?: any[];
}

export interface TMDBPersonDetails {
  id: number;
  name: string;
  biography?: string;
  birthday?: string;
  deathday?: string;
  place_of_birth?: string;
  profile_path?: string;
  imdb_id?: string;
}

export type TMDBMediaType = 'movie' | 'tv';

export interface TMDBMultiLanguageData<T> {
  [language: string]: T;
}

export interface TMDBMovieDetails extends MovieResponse {
  // Additional fields that might be used
  imdb_id?: string;
}

export interface TMDBTVDetails extends ShowResponse {
  // Additional fields that might be used
  imdb_id?: string;
}

export interface TMDBCompleteData {
  details: TMDBMultiLanguageData<MovieResponse | ShowResponse>;
  credits: any; // TMDBCreditsData
  alternative_titles:
    | MovieAlternativeTitlesResponse
    | ShowAlternativeTitlesResponse;
  external_ids: MovieExternalIdsResponse | TvExternalIdsResponse;
  images: any; // TMDBImagesData
  keywords: MovieKeywordResponse | TvKeywordsResponse;
  recommendations: MovieRecommendationsResponse | TvSimilarShowsResponse;
  reviews: MovieReviewsResponse | TvReviewsResponse;
  similar: SimilarMovieResponse | TvSimilarShowsResponse;
  translations: MovieTranslationsResponse | TvTranslationsResponse;
  videos: VideosResponse;
  watch_providers: WatchProviderResponse;
}

export interface TMDBEnrichedData {
  tmdbId: number;
  originalTitle: string;
  releaseDate?: string;
  posterPath?: string;
  backdropPath?: string;
  voteAverage?: number;
  voteCount?: number;
  status?: string;
  imdbId?: string;
  mediaType?: TMDBMediaType;
}

export interface TMDBFetchResult {
  success: boolean;
  data?: TMDBEnrichedData;
  error?: string;
}

export interface TMDBCast {
  id: number;
  name: string;
  character?: string;
  order: number;
  profile_path?: string;
}

export interface TMDBCrew {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path?: string;
}

export interface TMDBCredits {
  cast: TMDBCast[];
  crew: TMDBCrew[];
}
