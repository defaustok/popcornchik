/**
 * API Endpoint Summary
 * Generated: 2025-11-08T07:26:52.128Z
 * API: tmdb-api v3
 */

export const API_ENDPOINTS = {
  authenticationValidateKey: {
    method: 'GET',
    path: '/3/authentication',
    summary: 'Validate Key',
    operationId: 'authentication-validate-key'
  },
  accountDetails: {
    method: 'GET',
    path: '/3/account/{account_id}',
    summary: 'Details',
    operationId: 'account-details'
  },
  accountAddFavorite: {
    method: 'POST',
    path: '/3/account/{account_id}/favorite',
    summary: 'Add Favorite',
    operationId: 'account-add-favorite'
  },
  accountAddToWatchlist: {
    method: 'POST',
    path: '/3/account/{account_id}/watchlist',
    summary: 'Add To Watchlist',
    operationId: 'account-add-to-watchlist'
  },
  accountGetFavorites: {
    method: 'GET',
    path: '/3/account/{account_id}/favorite/movies',
    summary: 'Favorite Movies',
    operationId: 'account-get-favorites'
  },
  accountFavoriteTv: {
    method: 'GET',
    path: '/3/account/{account_id}/favorite/tv',
    summary: 'Favorite TV',
    operationId: 'account-favorite-tv'
  },
  accountLists: {
    method: 'GET',
    path: '/3/account/{account_id}/lists',
    summary: 'Lists',
    operationId: 'account-lists'
  },
  accountRatedMovies: {
    method: 'GET',
    path: '/3/account/{account_id}/rated/movies',
    summary: 'Rated Movies',
    operationId: 'account-rated-movies'
  },
  accountRatedTv: {
    method: 'GET',
    path: '/3/account/{account_id}/rated/tv',
    summary: 'Rated TV',
    operationId: 'account-rated-tv'
  },
  accountRatedTvEpisodes: {
    method: 'GET',
    path: '/3/account/{account_id}/rated/tv/episodes',
    summary: 'Rated TV Episodes',
    operationId: 'account-rated-tv-episodes'
  },
  accountWatchlistMovies: {
    method: 'GET',
    path: '/3/account/{account_id}/watchlist/movies',
    summary: 'Watchlist Movies',
    operationId: 'account-watchlist-movies'
  },
  accountWatchlistTv: {
    method: 'GET',
    path: '/3/account/{account_id}/watchlist/tv',
    summary: 'Watchlist TV',
    operationId: 'account-watchlist-tv'
  },
  authenticationCreateGuestSession: {
    method: 'GET',
    path: '/3/authentication/guest_session/new',
    summary: 'Create Guest Session',
    operationId: 'authentication-create-guest-session'
  },
  authenticationCreateRequestToken: {
    method: 'GET',
    path: '/3/authentication/token/new',
    summary: 'Create Request Token',
    operationId: 'authentication-create-request-token'
  },
  authenticationCreateSession: {
    method: 'POST',
    path: '/3/authentication/session/new',
    summary: 'Create Session',
    operationId: 'authentication-create-session'
  },
  authenticationCreateSessionFromV4Token: {
    method: 'POST',
    path: '/3/authentication/session/convert/4',
    summary: 'Create Session (from v4 token)',
    operationId: 'authentication-create-session-from-v4-token'
  },
  authenticationCreateSessionFromLogin: {
    method: 'POST',
    path: '/3/authentication/token/validate_with_login',
    summary: 'Create Session (with login)',
    operationId: 'authentication-create-session-from-login'
  },
  authenticationDeleteSession: {
    method: 'DELETE',
    path: '/3/authentication/session',
    summary: 'Delete Session',
    operationId: 'authentication-delete-session'
  },
  certificationMovieList: {
    method: 'GET',
    path: '/3/certification/movie/list',
    summary: 'Movie Certifications',
    operationId: 'certification-movie-list'
  },
  certificationsTvList: {
    method: 'GET',
    path: '/3/certification/tv/list',
    summary: 'TV Certifications',
    operationId: 'certifications-tv-list'
  },
  changesMovieList: {
    method: 'GET',
    path: '/3/movie/changes',
    summary: 'Movie List',
    operationId: 'changes-movie-list'
  },
  changesPeopleList: {
    method: 'GET',
    path: '/3/person/changes',
    summary: 'People List',
    operationId: 'changes-people-list'
  },
  changesTvList: {
    method: 'GET',
    path: '/3/tv/changes',
    summary: 'TV List',
    operationId: 'changes-tv-list'
  },
  collectionDetails: {
    method: 'GET',
    path: '/3/collection/{collection_id}',
    summary: 'Details',
    operationId: 'collection-details'
  },
  collectionImages: {
    method: 'GET',
    path: '/3/collection/{collection_id}/images',
    summary: 'Images',
    operationId: 'collection-images'
  },
  collectionTranslations: {
    method: 'GET',
    path: '/3/collection/{collection_id}/translations',
    summary: 'Translations',
    operationId: 'collection-translations'
  },
  companyDetails: {
    method: 'GET',
    path: '/3/company/{company_id}',
    summary: 'Details',
    operationId: 'company-details'
  },
  companyAlternativeNames: {
    method: 'GET',
    path: '/3/company/{company_id}/alternative_names',
    summary: 'Alternative Names',
    operationId: 'company-alternative-names'
  },
  companyImages: {
    method: 'GET',
    path: '/3/company/{company_id}/images',
    summary: 'Images',
    operationId: 'company-images'
  },
  configurationDetails: {
    method: 'GET',
    path: '/3/configuration',
    summary: 'Details',
    operationId: 'configuration-details'
  },
  configurationCountries: {
    method: 'GET',
    path: '/3/configuration/countries',
    summary: 'Countries',
    operationId: 'configuration-countries'
  },
  configurationJobs: {
    method: 'GET',
    path: '/3/configuration/jobs',
    summary: 'Jobs',
    operationId: 'configuration-jobs'
  },
  configurationLanguages: {
    method: 'GET',
    path: '/3/configuration/languages',
    summary: 'Languages',
    operationId: 'configuration-languages'
  },
  configurationPrimaryTranslations: {
    method: 'GET',
    path: '/3/configuration/primary_translations',
    summary: 'Primary Translations',
    operationId: 'configuration-primary-translations'
  },
  configurationTimezones: {
    method: 'GET',
    path: '/3/configuration/timezones',
    summary: 'Timezones',
    operationId: 'configuration-timezones'
  },
  creditDetails: {
    method: 'GET',
    path: '/3/credit/{credit_id}',
    summary: 'Details',
    operationId: 'credit-details'
  },
  discoverMovie: {
    method: 'GET',
    path: '/3/discover/movie',
    summary: 'Movie',
    operationId: 'discover-movie'
  },
  discoverTv: {
    method: 'GET',
    path: '/3/discover/tv',
    summary: 'TV',
    operationId: 'discover-tv'
  },
  findById: {
    method: 'GET',
    path: '/3/find/{external_id}',
    summary: 'Find By ID',
    operationId: 'find-by-id'
  },
  genreMovieList: {
    method: 'GET',
    path: '/3/genre/movie/list',
    summary: 'Movie List',
    operationId: 'genre-movie-list'
  },
  genreTvList: {
    method: 'GET',
    path: '/3/genre/tv/list',
    summary: 'TV List',
    operationId: 'genre-tv-list'
  },
  guestSessionRatedMovies: {
    method: 'GET',
    path: '/3/guest_session/{guest_session_id}/rated/movies',
    summary: 'Rated Movies',
    operationId: 'guest-session-rated-movies'
  },
  guestSessionRatedTv: {
    method: 'GET',
    path: '/3/guest_session/{guest_session_id}/rated/tv',
    summary: 'Rated TV',
    operationId: 'guest-session-rated-tv'
  },
  guestSessionRatedTvEpisodes: {
    method: 'GET',
    path: '/3/guest_session/{guest_session_id}/rated/tv/episodes',
    summary: 'Rated TV Episodes',
    operationId: 'guest-session-rated-tv-episodes'
  },
  keywordDetails: {
    method: 'GET',
    path: '/3/keyword/{keyword_id}',
    summary: 'Details',
    operationId: 'keyword-details'
  },
  keywordMovies: {
    method: 'GET',
    path: '/3/keyword/{keyword_id}/movies',
    summary: 'Movies',
    operationId: 'keyword-movies'
  },
  listAddMovie: {
    method: 'POST',
    path: '/3/list/{list_id}/add_item',
    summary: 'Add Movie',
    operationId: 'list-add-movie'
  },
  listCheckItemStatus: {
    method: 'GET',
    path: '/3/list/{list_id}/item_status',
    summary: 'Check Item Status',
    operationId: 'list-check-item-status'
  },
  listClear: {
    method: 'POST',
    path: '/3/list/{list_id}/clear',
    summary: 'Clear',
    operationId: 'list-clear'
  },
  listCreate: {
    method: 'POST',
    path: '/3/list',
    summary: 'Create',
    operationId: 'list-create'
  },
  listDelete: {
    method: 'DELETE',
    path: '/3/list/{list_id}',
    summary: 'Delete',
    operationId: 'list-delete'
  },
  listDetails: {
    method: 'GET',
    path: '/3/list/{list_id}',
    summary: 'Details',
    operationId: 'list-details'
  },
  listRemoveMovie: {
    method: 'POST',
    path: '/3/list/{list_id}/remove_item',
    summary: 'Remove Movie',
    operationId: 'list-remove-movie'
  },
  movieNowPlayingList: {
    method: 'GET',
    path: '/3/movie/now_playing',
    summary: 'Now Playing',
    operationId: 'movie-now-playing-list'
  },
  moviePopularList: {
    method: 'GET',
    path: '/3/movie/popular',
    summary: 'Popular',
    operationId: 'movie-popular-list'
  },
  movieTopRatedList: {
    method: 'GET',
    path: '/3/movie/top_rated',
    summary: 'Top Rated',
    operationId: 'movie-top-rated-list'
  },
  movieUpcomingList: {
    method: 'GET',
    path: '/3/movie/upcoming',
    summary: 'Upcoming',
    operationId: 'movie-upcoming-list'
  },
  movieDetails: {
    method: 'GET',
    path: '/3/movie/{movie_id}',
    summary: 'Details',
    operationId: 'movie-details'
  },
  movieAccountStates: {
    method: 'GET',
    path: '/3/movie/{movie_id}/account_states',
    summary: 'Account States',
    operationId: 'movie-account-states'
  },
  movieAlternativeTitles: {
    method: 'GET',
    path: '/3/movie/{movie_id}/alternative_titles',
    summary: 'Alternative Titles',
    operationId: 'movie-alternative-titles'
  },
  movieChanges: {
    method: 'GET',
    path: '/3/movie/{movie_id}/changes',
    summary: 'Changes',
    operationId: 'movie-changes'
  },
  movieCredits: {
    method: 'GET',
    path: '/3/movie/{movie_id}/credits',
    summary: 'Credits',
    operationId: 'movie-credits'
  },
  movieExternalIds: {
    method: 'GET',
    path: '/3/movie/{movie_id}/external_ids',
    summary: 'External IDs',
    operationId: 'movie-external-ids'
  },
  movieImages: {
    method: 'GET',
    path: '/3/movie/{movie_id}/images',
    summary: 'Images',
    operationId: 'movie-images'
  },
  movieKeywords: {
    method: 'GET',
    path: '/3/movie/{movie_id}/keywords',
    summary: 'Keywords',
    operationId: 'movie-keywords'
  },
  movieLatestId: {
    method: 'GET',
    path: '/3/movie/latest',
    summary: 'Latest',
    operationId: 'movie-latest-id'
  },
  movieLists: {
    method: 'GET',
    path: '/3/movie/{movie_id}/lists',
    summary: 'Lists',
    operationId: 'movie-lists'
  },
  movieRecommendations: {
    method: 'GET',
    path: '/3/movie/{movie_id}/recommendations',
    summary: 'Recommendations',
    operationId: 'movie-recommendations'
  },
  movieReleaseDates: {
    method: 'GET',
    path: '/3/movie/{movie_id}/release_dates',
    summary: 'Release Dates',
    operationId: 'movie-release-dates'
  },
  movieReviews: {
    method: 'GET',
    path: '/3/movie/{movie_id}/reviews',
    summary: 'Reviews',
    operationId: 'movie-reviews'
  },
  movieSimilar: {
    method: 'GET',
    path: '/3/movie/{movie_id}/similar',
    summary: 'Similar',
    operationId: 'movie-similar'
  },
  movieTranslations: {
    method: 'GET',
    path: '/3/movie/{movie_id}/translations',
    summary: 'Translations',
    operationId: 'movie-translations'
  },
  movieVideos: {
    method: 'GET',
    path: '/3/movie/{movie_id}/videos',
    summary: 'Videos',
    operationId: 'movie-videos'
  },
  movieWatchProviders: {
    method: 'GET',
    path: '/3/movie/{movie_id}/watch/providers',
    summary: 'Watch Providers',
    operationId: 'movie-watch-providers'
  },
  movieAddRating: {
    method: 'POST',
    path: '/3/movie/{movie_id}/rating',
    summary: 'Add Rating',
    operationId: 'movie-add-rating'
  },
  movieDeleteRating: {
    method: 'DELETE',
    path: '/3/movie/{movie_id}/rating',
    summary: 'Delete Rating',
    operationId: 'movie-delete-rating'
  },
  networkDetails: {
    method: 'GET',
    path: '/3/network/{network_id}',
    summary: 'Details',
    operationId: 'network-details'
  },
  detailsCopy: {
    method: 'GET',
    path: '/3/network/{network_id}/alternative_names',
    summary: 'Alternative Names',
    operationId: 'details-copy'
  },
  alternativeNamesCopy: {
    method: 'GET',
    path: '/3/network/{network_id}/images',
    summary: 'Images',
    operationId: 'alternative-names-copy'
  },
  personPopularList: {
    method: 'GET',
    path: '/3/person/popular',
    summary: 'Popular',
    operationId: 'person-popular-list'
  },
  personDetails: {
    method: 'GET',
    path: '/3/person/{person_id}',
    summary: 'Details',
    operationId: 'person-details'
  },
  personChanges: {
    method: 'GET',
    path: '/3/person/{person_id}/changes',
    summary: 'Changes',
    operationId: 'person-changes'
  },
  personCombinedCredits: {
    method: 'GET',
    path: '/3/person/{person_id}/combined_credits',
    summary: 'Combined Credits',
    operationId: 'person-combined-credits'
  },
  personExternalIds: {
    method: 'GET',
    path: '/3/person/{person_id}/external_ids',
    summary: 'External IDs',
    operationId: 'person-external-ids'
  },
  personImages: {
    method: 'GET',
    path: '/3/person/{person_id}/images',
    summary: 'Images',
    operationId: 'person-images'
  },
  personLatestId: {
    method: 'GET',
    path: '/3/person/latest',
    summary: 'Latest',
    operationId: 'person-latest-id'
  },
  personMovieCredits: {
    method: 'GET',
    path: '/3/person/{person_id}/movie_credits',
    summary: 'Movie Credits',
    operationId: 'person-movie-credits'
  },
  personTvCredits: {
    method: 'GET',
    path: '/3/person/{person_id}/tv_credits',
    summary: 'TV Credits',
    operationId: 'person-tv-credits'
  },
  personTaggedImages: {
    method: 'GET',
    path: '/3/person/{person_id}/tagged_images',
    summary: 'Tagged Images',
    operationId: 'person-tagged-images'
  },
  translations: {
    method: 'GET',
    path: '/3/person/{person_id}/translations',
    summary: 'Translations',
    operationId: 'translations'
  },
  reviewDetails: {
    method: 'GET',
    path: '/3/review/{review_id}',
    summary: 'Details',
    operationId: 'review-details'
  },
  searchCollection: {
    method: 'GET',
    path: '/3/search/collection',
    summary: 'Collection',
    operationId: 'search-collection'
  },
  searchCompany: {
    method: 'GET',
    path: '/3/search/company',
    summary: 'Company',
    operationId: 'search-company'
  },
  searchKeyword: {
    method: 'GET',
    path: '/3/search/keyword',
    summary: 'Keyword',
    operationId: 'search-keyword'
  },
  searchMovie: {
    method: 'GET',
    path: '/3/search/movie',
    summary: 'Movie',
    operationId: 'search-movie'
  },
  searchMulti: {
    method: 'GET',
    path: '/3/search/multi',
    summary: 'Multi',
    operationId: 'search-multi'
  },
  searchPerson: {
    method: 'GET',
    path: '/3/search/person',
    summary: 'Person',
    operationId: 'search-person'
  },
  searchTv: {
    method: 'GET',
    path: '/3/search/tv',
    summary: 'TV',
    operationId: 'search-tv'
  },
  trendingAll: {
    method: 'GET',
    path: '/3/trending/all/{time_window}',
    summary: 'All',
    operationId: 'trending-all'
  },
  trendingMovies: {
    method: 'GET',
    path: '/3/trending/movie/{time_window}',
    summary: 'Movies',
    operationId: 'trending-movies'
  },
  trendingPeople: {
    method: 'GET',
    path: '/3/trending/person/{time_window}',
    summary: 'People',
    operationId: 'trending-people'
  },
  trendingTv: {
    method: 'GET',
    path: '/3/trending/tv/{time_window}',
    summary: 'TV',
    operationId: 'trending-tv'
  },
  tvSeriesAiringTodayList: {
    method: 'GET',
    path: '/3/tv/airing_today',
    summary: 'Airing Today',
    operationId: 'tv-series-airing-today-list'
  },
  tvSeriesOnTheAirList: {
    method: 'GET',
    path: '/3/tv/on_the_air',
    summary: 'On The Air',
    operationId: 'tv-series-on-the-air-list'
  },
  tvSeriesPopularList: {
    method: 'GET',
    path: '/3/tv/popular',
    summary: 'Popular',
    operationId: 'tv-series-popular-list'
  },
  tvSeriesTopRatedList: {
    method: 'GET',
    path: '/3/tv/top_rated',
    summary: 'Top Rated',
    operationId: 'tv-series-top-rated-list'
  },
  tvSeriesDetails: {
    method: 'GET',
    path: '/3/tv/{series_id}',
    summary: 'Details',
    operationId: 'tv-series-details'
  },
  tvSeriesAccountStates: {
    method: 'GET',
    path: '/3/tv/{series_id}/account_states',
    summary: 'Account States',
    operationId: 'tv-series-account-states'
  },
  tvSeriesAggregateCredits: {
    method: 'GET',
    path: '/3/tv/{series_id}/aggregate_credits',
    summary: 'Aggregate Credits',
    operationId: 'tv-series-aggregate-credits'
  },
  tvSeriesAlternativeTitles: {
    method: 'GET',
    path: '/3/tv/{series_id}/alternative_titles',
    summary: 'Alternative Titles',
    operationId: 'tv-series-alternative-titles'
  },
  tvSeriesChanges: {
    method: 'GET',
    path: '/3/tv/{series_id}/changes',
    summary: 'Changes',
    operationId: 'tv-series-changes'
  },
  tvSeriesContentRatings: {
    method: 'GET',
    path: '/3/tv/{series_id}/content_ratings',
    summary: 'Content Ratings',
    operationId: 'tv-series-content-ratings'
  },
  tvSeriesCredits: {
    method: 'GET',
    path: '/3/tv/{series_id}/credits',
    summary: 'Credits',
    operationId: 'tv-series-credits'
  },
  tvSeriesEpisodeGroups: {
    method: 'GET',
    path: '/3/tv/{series_id}/episode_groups',
    summary: 'Episode Groups',
    operationId: 'tv-series-episode-groups'
  },
  tvSeriesExternalIds: {
    method: 'GET',
    path: '/3/tv/{series_id}/external_ids',
    summary: 'External IDs',
    operationId: 'tv-series-external-ids'
  },
  tvSeriesImages: {
    method: 'GET',
    path: '/3/tv/{series_id}/images',
    summary: 'Images',
    operationId: 'tv-series-images'
  },
  tvSeriesKeywords: {
    method: 'GET',
    path: '/3/tv/{series_id}/keywords',
    summary: 'Keywords',
    operationId: 'tv-series-keywords'
  },
  tvSeriesLatestId: {
    method: 'GET',
    path: '/3/tv/latest',
    summary: 'Latest',
    operationId: 'tv-series-latest-id'
  },
  listsCopy: {
    method: 'GET',
    path: '/3/tv/{series_id}/lists',
    summary: 'Lists',
    operationId: 'lists-copy'
  },
  tvSeriesRecommendations: {
    method: 'GET',
    path: '/3/tv/{series_id}/recommendations',
    summary: 'Recommendations',
    operationId: 'tv-series-recommendations'
  },
  tvSeriesReviews: {
    method: 'GET',
    path: '/3/tv/{series_id}/reviews',
    summary: 'Reviews',
    operationId: 'tv-series-reviews'
  },
  tvSeriesScreenedTheatrically: {
    method: 'GET',
    path: '/3/tv/{series_id}/screened_theatrically',
    summary: 'Screened Theatrically',
    operationId: 'tv-series-screened-theatrically'
  },
  tvSeriesSimilar: {
    method: 'GET',
    path: '/3/tv/{series_id}/similar',
    summary: 'Similar',
    operationId: 'tv-series-similar'
  },
  tvSeriesTranslations: {
    method: 'GET',
    path: '/3/tv/{series_id}/translations',
    summary: 'Translations',
    operationId: 'tv-series-translations'
  },
  tvSeriesVideos: {
    method: 'GET',
    path: '/3/tv/{series_id}/videos',
    summary: 'Videos',
    operationId: 'tv-series-videos'
  },
  tvSeriesWatchProviders: {
    method: 'GET',
    path: '/3/tv/{series_id}/watch/providers',
    summary: 'Watch Providers',
    operationId: 'tv-series-watch-providers'
  },
  tvSeriesAddRating: {
    method: 'POST',
    path: '/3/tv/{series_id}/rating',
    summary: 'Add Rating',
    operationId: 'tv-series-add-rating'
  },
  tvSeriesDeleteRating: {
    method: 'DELETE',
    path: '/3/tv/{series_id}/rating',
    summary: 'Delete Rating',
    operationId: 'tv-series-delete-rating'
  },
  tvSeasonDetails: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}',
    summary: 'Details',
    operationId: 'tv-season-details'
  },
  tvSeasonAccountStates: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/account_states',
    summary: 'Account States',
    operationId: 'tv-season-account-states'
  },
  tvSeasonAggregateCredits: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/aggregate_credits',
    summary: 'Aggregate Credits',
    operationId: 'tv-season-aggregate-credits'
  },
  tvSeasonChangesById: {
    method: 'GET',
    path: '/3/tv/season/{season_id}/changes',
    summary: 'Changes',
    operationId: 'tv-season-changes-by-id'
  },
  tvSeasonCredits: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/credits',
    summary: 'Credits',
    operationId: 'tv-season-credits'
  },
  tvSeasonExternalIds: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/external_ids',
    summary: 'External IDs',
    operationId: 'tv-season-external-ids'
  },
  tvSeasonImages: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/images',
    summary: 'Images',
    operationId: 'tv-season-images'
  },
  tvSeasonTranslations: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/translations',
    summary: 'Translations',
    operationId: 'tv-season-translations'
  },
  tvSeasonVideos: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/videos',
    summary: 'Videos',
    operationId: 'tv-season-videos'
  },
  tvSeasonWatchProviders: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/watch/providers',
    summary: 'Watch Providers',
    operationId: 'tv-season-watch-providers'
  },
  tvEpisodeDetails: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}',
    summary: 'Details',
    operationId: 'tv-episode-details'
  },
  tvEpisodeAccountStates: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/account_states',
    summary: 'Account States',
    operationId: 'tv-episode-account-states'
  },
  tvEpisodeChangesById: {
    method: 'GET',
    path: '/3/tv/episode/{episode_id}/changes',
    summary: 'Changes',
    operationId: 'tv-episode-changes-by-id'
  },
  tvEpisodeCredits: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/credits',
    summary: 'Credits',
    operationId: 'tv-episode-credits'
  },
  tvEpisodeExternalIds: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/external_ids',
    summary: 'External IDs',
    operationId: 'tv-episode-external-ids'
  },
  tvEpisodeImages: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/images',
    summary: 'Images',
    operationId: 'tv-episode-images'
  },
  tvEpisodeTranslations: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/translations',
    summary: 'Translations',
    operationId: 'tv-episode-translations'
  },
  tvEpisodeVideos: {
    method: 'GET',
    path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/videos',
    summary: 'Videos',
    operationId: 'tv-episode-videos'
  },
  tvEpisodeAddRating: {
    method: 'POST',
    path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
    summary: 'Add Rating',
    operationId: 'tv-episode-add-rating'
  },
  tvEpisodeDeleteRating: {
    method: 'DELETE',
    path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
    summary: 'Delete Rating',
    operationId: 'tv-episode-delete-rating'
  },
  tvEpisodeGroupDetails: {
    method: 'GET',
    path: '/3/tv/episode_group/{tv_episode_group_id}',
    summary: 'Details',
    operationId: 'tv-episode-group-details'
  },
  watchProvidersAvailableRegions: {
    method: 'GET',
    path: '/3/watch/providers/regions',
    summary: 'Available Regions',
    operationId: 'watch-providers-available-regions'
  },
  watchProvidersMovieList: {
    method: 'GET',
    path: '/3/watch/providers/movie',
    summary: 'Movie Providers',
    operationId: 'watch-providers-movie-list'
  },
  watchProviderTvList: {
    method: 'GET',
    path: '/3/watch/providers/tv',
    summary: 'TV Providers',
    operationId: 'watch-provider-tv-list'
  },
} as const;

export type APIEndpoint = typeof API_ENDPOINTS[keyof typeof API_ENDPOINTS];
