# API Documentation

**Generated:** 2025-11-08T07:26:52.127Z
**API:** tmdb-api v3
**Description:** No description provided

## Base URL
```
https://api.themoviedb.org
```

## Authentication
### sec0
- **Type:** apiKey
- **In:** header
- **Name:** Authorization

## Endpoints

### GET /3/authentication
**Summary:** Validate Key
**Description:** Test your API Key to see if it's valid.

**Responses:**
- **200**: 200
- **401**: 401

### GET /3/account/{account_id}
**Summary:** Details
**Description:** Get the public details of an account on TMDB.

**Parameters:**
- **account_id** (path): No description
- **session_id** (query): No description

**Responses:**
- **200**: 200

### POST /3/account/{account_id}/favorite
**Summary:** Add Favorite
**Description:** Mark a movie or TV show as a favourite.

**Parameters:**
- **account_id** (path): No description
- **session_id** (query): No description

**Responses:**
- **200**: 200

### POST /3/account/{account_id}/watchlist
**Summary:** Add To Watchlist
**Description:** Add a movie or TV show to your watchlist.

**Parameters:**
- **account_id** (path): No description
- **session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/account/{account_id}/favorite/movies
**Summary:** Favorite Movies
**Description:** Get a users list of favourite movies.

**Parameters:**
- **account_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **session_id** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/account/{account_id}/favorite/tv
**Summary:** Favorite TV
**Description:** Get a users list of favourite TV shows.

**Parameters:**
- **account_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **session_id** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/account/{account_id}/lists
**Summary:** Lists
**Description:** Get a users list of custom lists.

**Parameters:**
- **account_id** (path): No description
- **page** (query): No description
- **session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/account/{account_id}/rated/movies
**Summary:** Rated Movies
**Description:** Get a users list of rated movies.

**Parameters:**
- **account_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **session_id** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/account/{account_id}/rated/tv
**Summary:** Rated TV
**Description:** Get a users list of rated TV shows.

**Parameters:**
- **account_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **session_id** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/account/{account_id}/rated/tv/episodes
**Summary:** Rated TV Episodes
**Description:** Get a users list of rated TV episodes.

**Parameters:**
- **account_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **session_id** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/account/{account_id}/watchlist/movies
**Summary:** Watchlist Movies
**Description:** Get a list of movies added to a users watchlist.

**Parameters:**
- **account_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **session_id** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/account/{account_id}/watchlist/tv
**Summary:** Watchlist TV
**Description:** Get a list of TV shows added to a users watchlist.

**Parameters:**
- **account_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **session_id** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/authentication/guest_session/new
**Summary:** Create Guest Session
**Description:** No description

**Responses:**
- **200**: 200

### GET /3/authentication/token/new
**Summary:** Create Request Token
**Description:** No description

**Responses:**
- **200**: 200

### POST /3/authentication/session/new
**Summary:** Create Session
**Description:** No description

**Responses:**
- **200**: 200

### POST /3/authentication/session/convert/4
**Summary:** Create Session (from v4 token)
**Description:** No description

**Responses:**
- **200**: 200

### POST /3/authentication/token/validate_with_login
**Summary:** Create Session (with login)
**Description:** This method allows an application to validate a request token by entering a username and password.

**Responses:**
- **200**: 200

### DELETE /3/authentication/session
**Summary:** Delete Session
**Description:** No description

**Responses:**
- **200**: 200

### GET /3/certification/movie/list
**Summary:** Movie Certifications
**Description:** Get an up to date list of the officially supported movie certifications on TMDB.

**Responses:**
- **200**: 200

### GET /3/certification/tv/list
**Summary:** TV Certifications
**Description:** No description

**Responses:**
- **200**: 200

### GET /3/movie/changes
**Summary:** Movie List
**Description:** Get a list of all of the movie ids that have been changed in the past 24 hours.

**Parameters:**
- **end_date** (query): No description
- **page** (query): No description
- **start_date** (query): No description

**Responses:**
- **200**: 200

### GET /3/person/changes
**Summary:** People List
**Description:** No description

**Parameters:**
- **end_date** (query): No description
- **page** (query): No description
- **start_date** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/changes
**Summary:** TV List
**Description:** No description

**Parameters:**
- **end_date** (query): No description
- **page** (query): No description
- **start_date** (query): No description

**Responses:**
- **200**: 200

### GET /3/collection/{collection_id}
**Summary:** Details
**Description:** Get collection details by ID.

**Parameters:**
- **collection_id** (path): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/collection/{collection_id}/images
**Summary:** Images
**Description:** Get the images that belong to a collection.

**Parameters:**
- **collection_id** (path): No description
- **include_image_language** (query): specify a comma separated list of ISO-639-1 values to query, for example: `en-US,null`
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/collection/{collection_id}/translations
**Summary:** Translations
**Description:** No description

**Parameters:**
- **collection_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/company/{company_id}
**Summary:** Details
**Description:** Get the company details by ID.

**Parameters:**
- **company_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/company/{company_id}/alternative_names
**Summary:** Alternative Names
**Description:** Get the company details by ID.

**Parameters:**
- **company_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/company/{company_id}/images
**Summary:** Images
**Description:** Get the company logos by id.

**Parameters:**
- **company_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/configuration
**Summary:** Details
**Description:** Query the API configuration details.

**Responses:**
- **200**: 200

### GET /3/configuration/countries
**Summary:** Countries
**Description:** Get the list of countries (ISO 3166-1 tags) used throughout TMDB.

**Parameters:**
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/configuration/jobs
**Summary:** Jobs
**Description:** Get the list of the jobs and departments we use on TMDB.

**Responses:**
- **200**: 200

### GET /3/configuration/languages
**Summary:** Languages
**Description:** Get the list of languages (ISO 639-1 tags) used throughout TMDB.

**Responses:**
- **200**: 200

### GET /3/configuration/primary_translations
**Summary:** Primary Translations
**Description:** Get a list of the officially supported translations on TMDB.

**Responses:**
- **200**: 200

### GET /3/configuration/timezones
**Summary:** Timezones
**Description:** Get the list of timezones used throughout TMDB.

**Responses:**
- **200**: 200

### GET /3/credit/{credit_id}
**Summary:** Details
**Description:** Get a movie or TV credit details by ID.

**Parameters:**
- **credit_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/discover/movie
**Summary:** Movie
**Description:** Find movies using over 30 filters and sort options.

**Parameters:**
- **certification** (query): use in conjunction with `region`
- **certification.gte** (query): use in conjunction with `region`
- **certification.lte** (query): use in conjunction with `region`
- **certification_country** (query): use in conjunction with the `certification`, `certification.gte` and `certification.lte` filters
- **include_adult** (query): No description
- **include_video** (query): No description
- **language** (query): No description
- **page** (query): No description
- **primary_release_year** (query): No description
- **primary_release_date.gte** (query): No description
- **primary_release_date.lte** (query): No description
- **region** (query): No description
- **release_date.gte** (query): No description
- **release_date.lte** (query): No description
- **sort_by** (query): No description
- **vote_average.gte** (query): No description
- **vote_average.lte** (query): No description
- **vote_count.gte** (query): No description
- **vote_count.lte** (query): No description
- **watch_region** (query): use in conjunction with `with_watch_monetization_types ` or `with_watch_providers `
- **with_cast** (query): can be a comma (`AND`) or pipe (`OR`) separated query
- **with_companies** (query): can be a comma (`AND`) or pipe (`OR`) separated query
- **with_crew** (query): can be a comma (`AND`) or pipe (`OR`) separated query
- **with_genres** (query): can be a comma (`AND`) or pipe (`OR`) separated query
- **with_keywords** (query): can be a comma (`AND`) or pipe (`OR`) separated query
- **with_origin_country** (query): No description
- **with_original_language** (query): No description
- **with_people** (query): can be a comma (`AND`) or pipe (`OR`) separated query
- **with_release_type** (query): possible values are: [1, 2, 3, 4, 5, 6] can be a comma (`AND`) or pipe (`OR`) separated query, can be used in conjunction with `region`
- **with_runtime.gte** (query): No description
- **with_runtime.lte** (query): No description
- **with_watch_monetization_types** (query): possible values are: [flatrate, free, ads, rent, buy] use in conjunction with `watch_region`, can be a comma (`AND`) or pipe (`OR`) separated query
- **with_watch_providers** (query): use in conjunction with `watch_region`, can be a comma (`AND`) or pipe (`OR`) separated query
- **without_companies** (query): No description
- **without_genres** (query): No description
- **without_keywords** (query): No description
- **without_watch_providers** (query): No description
- **year** (query): No description

**Responses:**
- **200**: 200

### GET /3/discover/tv
**Summary:** TV
**Description:** Find TV shows using over 30 filters and sort options.

**Parameters:**
- **air_date.gte** (query): No description
- **air_date.lte** (query): No description
- **first_air_date_year** (query): No description
- **first_air_date.gte** (query): No description
- **first_air_date.lte** (query): No description
- **include_adult** (query): No description
- **include_null_first_air_dates** (query): No description
- **language** (query): No description
- **page** (query): No description
- **screened_theatrically** (query): No description
- **sort_by** (query): No description
- **timezone** (query): No description
- **vote_average.gte** (query): No description
- **vote_average.lte** (query): No description
- **vote_count.gte** (query): No description
- **vote_count.lte** (query): No description
- **watch_region** (query): use in conjunction with `with_watch_monetization_types ` or `with_watch_providers `
- **with_companies** (query): can be a comma (`AND`) or pipe (`OR`) separated query
- **with_genres** (query): can be a comma (`AND`) or pipe (`OR`) separated query
- **with_keywords** (query): can be a comma (`AND`) or pipe (`OR`) separated query
- **with_networks** (query): No description
- **with_origin_country** (query): No description
- **with_original_language** (query): No description
- **with_runtime.gte** (query): No description
- **with_runtime.lte** (query): No description
- **with_status** (query): possible values are: [0, 1, 2, 3, 4, 5], can be a comma (`AND`) or pipe (`OR`) separated query
- **with_watch_monetization_types** (query): possible values are: [flatrate, free, ads, rent, buy] use in conjunction with `watch_region`, can be a comma (`AND`) or pipe (`OR`) separated query
- **with_watch_providers** (query): use in conjunction with `watch_region`, can be a comma (`AND`) or pipe (`OR`) separated query
- **without_companies** (query): No description
- **without_genres** (query): No description
- **without_keywords** (query): No description
- **without_watch_providers** (query): No description
- **with_type** (query): possible values are: [0, 1, 2, 3, 4, 5, 6], can be a comma (`AND`) or pipe (`OR`) separated query

**Responses:**
- **200**: 200

### GET /3/find/{external_id}
**Summary:** Find By ID
**Description:** Find data by external ID's.

**Parameters:**
- **external_id** (path): No description
- **external_source** (query): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/genre/movie/list
**Summary:** Movie List
**Description:** Get the list of official genres for movies.

**Parameters:**
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/genre/tv/list
**Summary:** TV List
**Description:** Get the list of official genres for TV shows.

**Parameters:**
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/guest_session/{guest_session_id}/rated/movies
**Summary:** Rated Movies
**Description:** Get the rated movies for a guest session.

**Parameters:**
- **guest_session_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/guest_session/{guest_session_id}/rated/tv
**Summary:** Rated TV
**Description:** Get the rated TV shows for a guest session.

**Parameters:**
- **guest_session_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/guest_session/{guest_session_id}/rated/tv/episodes
**Summary:** Rated TV Episodes
**Description:** Get the rated TV episodes for a guest session.

**Parameters:**
- **guest_session_id** (path): No description
- **language** (query): No description
- **page** (query): No description
- **sort_by** (query): No description

**Responses:**
- **200**: 200

### GET /3/keyword/{keyword_id}
**Summary:** Details
**Description:** No description

**Parameters:**
- **keyword_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/keyword/{keyword_id}/movies
**Summary:** Movies
**Description:** No description

**Parameters:**
- **keyword_id** (path): No description
- **include_adult** (query): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### POST /3/list/{list_id}/add_item
**Summary:** Add Movie
**Description:** Add a movie to a list.

**Parameters:**
- **list_id** (path): No description
- **session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/list/{list_id}/item_status
**Summary:** Check Item Status
**Description:** Use this method to check if an item has already been added to the list.

**Parameters:**
- **list_id** (path): No description
- **language** (query): No description
- **movie_id** (query): No description

**Responses:**
- **200**: 200

### POST /3/list/{list_id}/clear
**Summary:** Clear
**Description:** Clear all items from a list.

**Parameters:**
- **list_id** (path): No description
- **session_id** (query): No description
- **confirm** (query): No description

**Responses:**
- **200**: 200

### POST /3/list
**Summary:** Create
**Description:** No description

**Parameters:**
- **session_id** (query): No description

**Responses:**
- **200**: 200

### DELETE /3/list/{list_id}
**Summary:** Delete
**Description:** Delete a list.

**Parameters:**
- **list_id** (path): No description
- **session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/list/{list_id}
**Summary:** Details
**Description:** No description

**Parameters:**
- **list_id** (path): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### POST /3/list/{list_id}/remove_item
**Summary:** Remove Movie
**Description:** Remove a movie from a list.

**Parameters:**
- **list_id** (path): No description
- **session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/now_playing
**Summary:** Now Playing
**Description:** Get a list of movies that are currently in theatres.

**Parameters:**
- **language** (query): No description
- **page** (query): No description
- **region** (query): ISO-3166-1 code

**Responses:**
- **200**: 200

### GET /3/movie/popular
**Summary:** Popular
**Description:** Get a list of movies ordered by popularity.

**Parameters:**
- **language** (query): No description
- **page** (query): No description
- **region** (query): ISO-3166-1 code

**Responses:**
- **200**: 200

### GET /3/movie/top_rated
**Summary:** Top Rated
**Description:** Get a list of movies ordered by rating.

**Parameters:**
- **language** (query): No description
- **page** (query): No description
- **region** (query): ISO-3166-1 code

**Responses:**
- **200**: 200

### GET /3/movie/upcoming
**Summary:** Upcoming
**Description:** Get a list of movies that are being released soon.

**Parameters:**
- **language** (query): No description
- **page** (query): No description
- **region** (query): ISO-3166-1 code

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}
**Summary:** Details
**Description:** Get the top level details of a movie by ID.

**Parameters:**
- **movie_id** (path): No description
- **append_to_response** (query): comma separated list of endpoints within this namespace, 20 items max
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/account_states
**Summary:** Account States
**Description:** Get the rating, watchlist and favourite status of an account.

**Parameters:**
- **movie_id** (path): No description
- **session_id** (query): No description
- **guest_session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/alternative_titles
**Summary:** Alternative Titles
**Description:** Get the alternative titles for a movie.

**Parameters:**
- **movie_id** (path): No description
- **country** (query): specify a ISO-3166-1 value to filter the results

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/changes
**Summary:** Changes
**Description:** Get the recent changes for a movie.

**Parameters:**
- **movie_id** (path): No description
- **end_date** (query): No description
- **page** (query): No description
- **start_date** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/credits
**Summary:** Credits
**Description:** No description

**Parameters:**
- **movie_id** (path): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/external_ids
**Summary:** External IDs
**Description:** No description

**Parameters:**
- **movie_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/images
**Summary:** Images
**Description:** Get the images that belong to a movie.

**Parameters:**
- **movie_id** (path): No description
- **include_image_language** (query): specify a comma separated list of ISO-639-1 values to query, for example: `en-US,null`
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/keywords
**Summary:** Keywords
**Description:** No description

**Parameters:**
- **movie_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/movie/latest
**Summary:** Latest
**Description:** Get the newest movie ID.

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/lists
**Summary:** Lists
**Description:** Get the lists that a movie has been added to.

**Parameters:**
- **movie_id** (path): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/recommendations
**Summary:** Recommendations
**Description:** No description

**Parameters:**
- **movie_id** (path): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/release_dates
**Summary:** Release Dates
**Description:** Get the release dates and certifications for a movie.

**Parameters:**
- **movie_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/reviews
**Summary:** Reviews
**Description:** Get the user reviews for a movie.

**Parameters:**
- **movie_id** (path): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/similar
**Summary:** Similar
**Description:** Get the similar movies based on genres and keywords.

**Parameters:**
- **movie_id** (path): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/translations
**Summary:** Translations
**Description:** Get the translations for a movie.

**Parameters:**
- **movie_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/videos
**Summary:** Videos
**Description:** No description

**Parameters:**
- **movie_id** (path): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/movie/{movie_id}/watch/providers
**Summary:** Watch Providers
**Description:** Get the list of streaming providers we have for a movie.

**Parameters:**
- **movie_id** (path): No description

**Responses:**
- **200**: 200

### POST /3/movie/{movie_id}/rating
**Summary:** Add Rating
**Description:** Rate a movie and save it to your rated list.

**Parameters:**
- **movie_id** (path): No description
- **guest_session_id** (query): No description
- **session_id** (query): No description
- **Content-Type** (header): No description

**Responses:**
- **200**: 200

### DELETE /3/movie/{movie_id}/rating
**Summary:** Delete Rating
**Description:** Delete a user rating.

**Parameters:**
- **movie_id** (path): No description
- **Content-Type** (header): No description
- **guest_session_id** (query): No description
- **session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/network/{network_id}
**Summary:** Details
**Description:** No description

**Parameters:**
- **network_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/network/{network_id}/alternative_names
**Summary:** Alternative Names
**Description:** Get the alternative names of a network.

**Parameters:**
- **network_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/network/{network_id}/images
**Summary:** Images
**Description:** Get the TV network logos by id.

**Parameters:**
- **network_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/person/popular
**Summary:** Popular
**Description:** Get a list of people ordered by popularity.

**Parameters:**
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/person/{person_id}
**Summary:** Details
**Description:** Query the top level details of a person.

**Parameters:**
- **person_id** (path): No description
- **append_to_response** (query): comma separated list of endpoints within this namespace, 20 items max
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/person/{person_id}/changes
**Summary:** Changes
**Description:** Get the recent changes for a person.

**Parameters:**
- **person_id** (path): No description
- **end_date** (query): No description
- **page** (query): No description
- **start_date** (query): No description

**Responses:**
- **200**: 200

### GET /3/person/{person_id}/combined_credits
**Summary:** Combined Credits
**Description:** Get the combined movie and TV credits that belong to a person.

**Parameters:**
- **person_id** (path): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/person/{person_id}/external_ids
**Summary:** External IDs
**Description:** Get the external ID's that belong to a person.

**Parameters:**
- **person_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/person/{person_id}/images
**Summary:** Images
**Description:** Get the profile images that belong to a person.

**Parameters:**
- **person_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/person/latest
**Summary:** Latest
**Description:** Get the newest created person. This is a live response and will continuously change.

**Responses:**
- **200**: 200

### GET /3/person/{person_id}/movie_credits
**Summary:** Movie Credits
**Description:** Get the movie credits for a person.

**Parameters:**
- **person_id** (path): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/person/{person_id}/tv_credits
**Summary:** TV Credits
**Description:** Get the TV credits that belong to a person.

**Parameters:**
- **person_id** (path): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/person/{person_id}/tagged_images
**Summary:** Tagged Images
**Description:** Get the tagged images for a person.

**Parameters:**
- **person_id** (path): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/person/{person_id}/translations
**Summary:** Translations
**Description:** Get the translations that belong to a person.

**Parameters:**
- **person_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/review/{review_id}
**Summary:** Details
**Description:** Retrieve the details of a movie or TV show review.

**Parameters:**
- **review_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/search/collection
**Summary:** Collection
**Description:** Search for collections by their original, translated and alternative names.

**Parameters:**
- **query** (query): No description
- **include_adult** (query): No description
- **language** (query): No description
- **page** (query): No description
- **region** (query): No description

**Responses:**
- **200**: 200

### GET /3/search/company
**Summary:** Company
**Description:** Search for companies by their original and alternative names.

**Parameters:**
- **query** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/search/keyword
**Summary:** Keyword
**Description:** Search for keywords by their name.

**Parameters:**
- **query** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/search/movie
**Summary:** Movie
**Description:** Search for movies by their original, translated and alternative titles.

**Parameters:**
- **query** (query): No description
- **include_adult** (query): No description
- **language** (query): No description
- **primary_release_year** (query): No description
- **page** (query): No description
- **region** (query): No description
- **year** (query): No description

**Responses:**
- **200**: 200

### GET /3/search/multi
**Summary:** Multi
**Description:** Use multi search when you want to search for movies, TV shows and people in a single request.

**Parameters:**
- **query** (query): No description
- **include_adult** (query): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/search/person
**Summary:** Person
**Description:** Search for people by their name and also known as names.

**Parameters:**
- **query** (query): No description
- **include_adult** (query): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/search/tv
**Summary:** TV
**Description:** Search for TV shows by their original, translated and also known as names.

**Parameters:**
- **query** (query): No description
- **first_air_date_year** (query): Search only the first air date. Valid values are: 1000..9999
- **include_adult** (query): No description
- **language** (query): No description
- **page** (query): No description
- **year** (query): Search the first air date and all episode air dates. Valid values are: 1000..9999

**Responses:**
- **200**: 200

### GET /3/trending/all/{time_window}
**Summary:** All
**Description:** Get the trending movies, TV shows and people.

**Parameters:**
- **time_window** (path): No description
- **language** (query): `ISO-639-1`-`ISO-3166-1` code

**Responses:**
- **200**: 200

### GET /3/trending/movie/{time_window}
**Summary:** Movies
**Description:** Get the trending movies on TMDB.

**Parameters:**
- **time_window** (path): No description
- **language** (query): `ISO-639-1`-`ISO-3166-1` code

**Responses:**
- **200**: 200

### GET /3/trending/person/{time_window}
**Summary:** People
**Description:** Get the trending people on TMDB.

**Parameters:**
- **time_window** (path): No description
- **language** (query): `ISO-639-1`-`ISO-3166-1` code

**Responses:**
- **200**: 200

### GET /3/trending/tv/{time_window}
**Summary:** TV
**Description:** Get the trending TV shows on TMDB.

**Parameters:**
- **time_window** (path): No description
- **language** (query): `ISO-639-1`-`ISO-3166-1` code

**Responses:**
- **200**: 200

### GET /3/tv/airing_today
**Summary:** Airing Today
**Description:** Get a list of TV shows airing today.

**Parameters:**
- **language** (query): No description
- **page** (query): No description
- **timezone** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/on_the_air
**Summary:** On The Air
**Description:** Get a list of TV shows that air in the next 7 days.

**Parameters:**
- **language** (query): No description
- **page** (query): No description
- **timezone** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/popular
**Summary:** Popular
**Description:** Get a list of TV shows ordered by popularity.

**Parameters:**
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/top_rated
**Summary:** Top Rated
**Description:** Get a list of TV shows ordered by rating.

**Parameters:**
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}
**Summary:** Details
**Description:** Get the details of a TV show.

**Parameters:**
- **series_id** (path): No description
- **append_to_response** (query): comma separated list of endpoints within this namespace, 20 items max
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/account_states
**Summary:** Account States
**Description:** Get the rating, watchlist and favourite status.

**Parameters:**
- **series_id** (path): No description
- **session_id** (query): No description
- **guest_session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/aggregate_credits
**Summary:** Aggregate Credits
**Description:** Get the aggregate credits (cast and crew) that have been added to a TV show.

**Parameters:**
- **series_id** (path): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/alternative_titles
**Summary:** Alternative Titles
**Description:** Get the alternative titles that have been added to a TV show.

**Parameters:**
- **series_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/changes
**Summary:** Changes
**Description:** Get the recent changes for a TV show.

**Parameters:**
- **series_id** (path): No description
- **end_date** (query): No description
- **page** (query): No description
- **start_date** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/content_ratings
**Summary:** Content Ratings
**Description:** Get the content ratings that have been added to a TV show.

**Parameters:**
- **series_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/credits
**Summary:** Credits
**Description:** Get the latest season credits of a TV show.

**Parameters:**
- **series_id** (path): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/episode_groups
**Summary:** Episode Groups
**Description:** Get the episode groups that have been added to a TV show.

**Parameters:**
- **series_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/external_ids
**Summary:** External IDs
**Description:** Get a list of external IDs that have been added to a TV show.

**Parameters:**
- **series_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/images
**Summary:** Images
**Description:** Get the images that belong to a TV series.

**Parameters:**
- **series_id** (path): No description
- **include_image_language** (query): specify a comma separated list of ISO-639-1 values to query, for example: `en-US,null`
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/keywords
**Summary:** Keywords
**Description:** Get a list of keywords that have been added to a TV show.

**Parameters:**
- **series_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/latest
**Summary:** Latest
**Description:** Get the newest TV show ID.

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/lists
**Summary:** Lists
**Description:** Get the lists that a TV series has been added to.

**Parameters:**
- **series_id** (path): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/recommendations
**Summary:** Recommendations
**Description:** No description

**Parameters:**
- **series_id** (path): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/reviews
**Summary:** Reviews
**Description:** Get the reviews that have been added to a TV show.

**Parameters:**
- **series_id** (path): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/screened_theatrically
**Summary:** Screened Theatrically
**Description:** Get the seasons and episodes that have screened theatrically.

**Parameters:**
- **series_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/similar
**Summary:** Similar
**Description:** Get the similar TV shows.

**Parameters:**
- **series_id** (path): No description
- **language** (query): No description
- **page** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/translations
**Summary:** Translations
**Description:** Get the translations that have been added to a TV show.

**Parameters:**
- **series_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/videos
**Summary:** Videos
**Description:** Get the videos that belong to a TV show.

**Parameters:**
- **series_id** (path): No description
- **include_video_language** (query): filter the list results by language, supports more than one value by using a comma
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/watch/providers
**Summary:** Watch Providers
**Description:** Get the list of streaming providers we have for a TV show.

**Parameters:**
- **series_id** (path): No description

**Responses:**
- **200**: 200

### POST /3/tv/{series_id}/rating
**Summary:** Add Rating
**Description:** Rate a TV show and save it to your rated list.

**Parameters:**
- **series_id** (path): No description
- **guest_session_id** (query): No description
- **session_id** (query): No description
- **Content-Type** (header): No description

**Responses:**
- **200**: 200

### DELETE /3/tv/{series_id}/rating
**Summary:** Delete Rating
**Description:** No description

**Parameters:**
- **series_id** (path): No description
- **Content-Type** (header): No description
- **guest_session_id** (query): No description
- **session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}
**Summary:** Details
**Description:** Query the details of a TV season.

**Parameters:**
- **series_id** (path): No description
- **season_number** (path): No description
- **append_to_response** (query): comma separated list of endpoints within this namespace, 20 items max
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/account_states
**Summary:** Account States
**Description:** Get the rating, watchlist and favourite status.

**Parameters:**
- **series_id** (path): No description
- **session_id** (query): No description
- **guest_session_id** (query): No description
- **season_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/aggregate_credits
**Summary:** Aggregate Credits
**Description:** Get the aggregate credits (cast and crew) that have been added to a TV season.

**Parameters:**
- **series_id** (path): No description
- **language** (query): No description
- **season_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/season/{season_id}/changes
**Summary:** Changes
**Description:** Get the recent changes for a TV season.

**Parameters:**
- **end_date** (query): No description
- **page** (query): No description
- **start_date** (query): No description
- **season_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/credits
**Summary:** Credits
**Description:** No description

**Parameters:**
- **series_id** (path): No description
- **season_number** (path): No description
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/external_ids
**Summary:** External IDs
**Description:** Get a list of external IDs that have been added to a TV season.

**Parameters:**
- **series_id** (path): No description
- **season_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/images
**Summary:** Images
**Description:** Get the images that belong to a TV season.

**Parameters:**
- **series_id** (path): No description
- **include_image_language** (query): specify a comma separated list of ISO-639-1 values to query, for example: `en-US,null`
- **language** (query): No description
- **season_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/translations
**Summary:** Translations
**Description:** Get the translations for a TV season.

**Parameters:**
- **series_id** (path): No description
- **season_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/videos
**Summary:** Videos
**Description:** Get the videos that belong to a TV season.

**Parameters:**
- **series_id** (path): No description
- **include_video_language** (query): filter the list results by language, supports more than one value by using a comma
- **language** (query): No description
- **season_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/watch/providers
**Summary:** Watch Providers
**Description:** Get the list of streaming providers we have for a TV season.

**Parameters:**
- **series_id** (path): No description
- **language** (query): No description
- **season_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/episode/{episode_number}
**Summary:** Details
**Description:** Query the details of a TV episode.

**Parameters:**
- **series_id** (path): No description
- **season_number** (path): No description
- **episode_number** (path): No description
- **append_to_response** (query): comma separated list of endpoints within this namespace, 20 items max
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/episode/{episode_number}/account_states
**Summary:** Account States
**Description:** Get the rating, watchlist and favourite status.

**Parameters:**
- **series_id** (path): No description
- **session_id** (query): No description
- **season_number** (path): No description
- **episode_number** (path): No description
- **guest_session_id** (query): No description

**Responses:**
- **200**: 200

### GET /3/tv/episode/{episode_id}/changes
**Summary:** Changes
**Description:** Get the recent changes for a TV episode.

**Parameters:**
- **episode_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/episode/{episode_number}/credits
**Summary:** Credits
**Description:** No description

**Parameters:**
- **series_id** (path): No description
- **season_number** (path): No description
- **language** (query): No description
- **episode_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/episode/{episode_number}/external_ids
**Summary:** External IDs
**Description:** Get a list of external IDs that have been added to a TV episode.

**Parameters:**
- **series_id** (path): No description
- **season_number** (path): No description
- **episode_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/episode/{episode_number}/images
**Summary:** Images
**Description:** Get the images that belong to a TV episode.

**Parameters:**
- **series_id** (path): No description
- **include_image_language** (query): specify a comma separated list of ISO-639-1 values to query, for example: `en-US,null`
- **language** (query): No description
- **season_number** (path): No description
- **episode_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/episode/{episode_number}/translations
**Summary:** Translations
**Description:** Get the translations that have been added to a TV episode.

**Parameters:**
- **series_id** (path): No description
- **season_number** (path): No description
- **episode_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/{series_id}/season/{season_number}/episode/{episode_number}/videos
**Summary:** Videos
**Description:** Get the videos that belong to a TV episode.

**Parameters:**
- **series_id** (path): No description
- **include_video_language** (query): filter the list results by language, supports more than one value by using a comma
- **language** (query): No description
- **season_number** (path): No description
- **episode_number** (path): No description

**Responses:**
- **200**: 200

### POST /3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating
**Summary:** Add Rating
**Description:** Rate a TV episode and save it to your rated list.

**Parameters:**
- **series_id** (path): No description
- **guest_session_id** (query): No description
- **session_id** (query): No description
- **Content-Type** (header): No description
- **season_number** (path): No description
- **episode_number** (path): No description

**Responses:**
- **200**: 200

### DELETE /3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating
**Summary:** Delete Rating
**Description:** Delete your rating on a TV episode.

**Parameters:**
- **series_id** (path): No description
- **Content-Type** (header): No description
- **guest_session_id** (query): No description
- **session_id** (query): No description
- **season_number** (path): No description
- **episode_number** (path): No description

**Responses:**
- **200**: 200

### GET /3/tv/episode_group/{tv_episode_group_id}
**Summary:** Details
**Description:** Get the details of a TV episode group.

**Parameters:**
- **tv_episode_group_id** (path): No description

**Responses:**
- **200**: 200

### GET /3/watch/providers/regions
**Summary:** Available Regions
**Description:** Get the list of the countries we have watch provider (OTT/streaming) data for.

**Parameters:**
- **language** (query): No description

**Responses:**
- **200**: 200

### GET /3/watch/providers/movie
**Summary:** Movie Providers
**Description:** Get the list of streaming providers we have for movies.

**Parameters:**
- **language** (query): No description
- **watch_region** (query): No description

**Responses:**
- **200**: 200

### GET /3/watch/providers/tv
**Summary:** TV Providers
**Description:** Get the list of streaming providers we have for TV shows.

**Parameters:**
- **language** (query): No description
- **watch_region** (query): No description

**Responses:**
- **200**: 200

