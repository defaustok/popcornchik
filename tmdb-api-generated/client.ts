/**
 * Generated API Client
 * Source: TMDBM-openapi.json
 * Generated: 2025-11-08T07:26:52.125Z
 * API: tmdb-api v3
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

export class APIClient {
  private client: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string = 'https://api.themoviedb.org', apiKey?: string) {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey && { 'Authorization': `Bearer ${apiKey}` })
      }
    });
  }

  // Set authentication token
  setAuthToken(token: string): void {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  // Generic request method
  async request<T = any>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.client.request(config);
      return response.data;
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // Validate Key
  async authenticationValidateKey(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/authentication`,
    });
  }

  // Details
  async accountDetails(account_id: number, session_id?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/account/${account_id}?${session_id ? `session_id=${session_id}&` : ''}`,
    });
  }

  // Add Favorite
  async accountAddFavorite(account_id: number, session_id?: string): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/account/${account_id}/favorite?${session_id ? `session_id=${session_id}&` : ''}`,
      data: body
    });
  }

  // Add To Watchlist
  async accountAddToWatchlist(account_id: number, session_id?: string): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/account/${account_id}/watchlist?${session_id ? `session_id=${session_id}&` : ''}`,
      data: body
    });
  }

  // Favorite Movies
  async accountGetFavorites(account_id: number, language?: string, page?: number, session_id?: string, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/account/${account_id}/favorite/movies?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Favorite TV
  async accountFavoriteTv(account_id: number, language?: string, page?: number, session_id?: string, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/account/${account_id}/favorite/tv?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Lists
  async accountLists(account_id: number, page?: number, session_id?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/account/${account_id}/lists?${page ? `page=${page}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''}`,
    });
  }

  // Rated Movies
  async accountRatedMovies(account_id: number, language?: string, page?: number, session_id?: string, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/account/${account_id}/rated/movies?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Rated TV
  async accountRatedTv(account_id: number, language?: string, page?: number, session_id?: string, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/account/${account_id}/rated/tv?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Rated TV Episodes
  async accountRatedTvEpisodes(account_id: number, language?: string, page?: number, session_id?: string, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/account/${account_id}/rated/tv/episodes?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Watchlist Movies
  async accountWatchlistMovies(account_id: number, language?: string, page?: number, session_id?: string, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/account/${account_id}/watchlist/movies?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Watchlist TV
  async accountWatchlistTv(account_id: number, language?: string, page?: number, session_id?: string, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/account/${account_id}/watchlist/tv?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Create Guest Session
  async authenticationCreateGuestSession(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/authentication/guest_session/new`,
    });
  }

  // Create Request Token
  async authenticationCreateRequestToken(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/authentication/token/new`,
    });
  }

  // Create Session
  async authenticationCreateSession(): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/authentication/session/new`,
      data: body
    });
  }

  // Create Session (from v4 token)
  async authenticationCreateSessionFromV4Token(): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/authentication/session/convert/4`,
      data: body
    });
  }

  // Create Session (with login)
  async authenticationCreateSessionFromLogin(): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/authentication/token/validate_with_login`,
      data: body
    });
  }

  // Delete Session
  async authenticationDeleteSession(): Promise<any> {
    return this.request({
      method: 'DELETE',
      url: `/3/authentication/session`,
    });
  }

  // Movie Certifications
  async certificationMovieList(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/certification/movie/list`,
    });
  }

  // TV Certifications
  async certificationsTvList(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/certification/tv/list`,
    });
  }

  // Movie List
  async changesMovieList(end_date?: string, page?: number, start_date?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/changes?${end_date ? `end_date=${end_date}&` : ''} + ${page ? `page=${page}&` : ''} + ${start_date ? `start_date=${start_date}&` : ''}`,
    });
  }

  // People List
  async changesPeopleList(end_date?: string, page?: number, start_date?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/changes?${end_date ? `end_date=${end_date}&` : ''} + ${page ? `page=${page}&` : ''} + ${start_date ? `start_date=${start_date}&` : ''}`,
    });
  }

  // TV List
  async changesTvList(end_date?: string, page?: number, start_date?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/changes?${end_date ? `end_date=${end_date}&` : ''} + ${page ? `page=${page}&` : ''} + ${start_date ? `start_date=${start_date}&` : ''}`,
    });
  }

  // Details
  async collectionDetails(collection_id: number, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/collection/${collection_id}?${language ? `language=${language}&` : ''}`,
    });
  }

  // Images
  async collectionImages(collection_id: number, include_image_language?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/collection/${collection_id}/images?${include_image_language ? `include_image_language=${include_image_language}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Translations
  async collectionTranslations(collection_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/collection/${collection_id}/translations`,
    });
  }

  // Details
  async companyDetails(company_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/company/${company_id}`,
    });
  }

  // Alternative Names
  async companyAlternativeNames(company_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/company/${company_id}/alternative_names`,
    });
  }

  // Images
  async companyImages(company_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/company/${company_id}/images`,
    });
  }

  // Details
  async configurationDetails(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/configuration`,
    });
  }

  // Countries
  async configurationCountries(language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/configuration/countries?${language ? `language=${language}&` : ''}`,
    });
  }

  // Jobs
  async configurationJobs(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/configuration/jobs`,
    });
  }

  // Languages
  async configurationLanguages(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/configuration/languages`,
    });
  }

  // Primary Translations
  async configurationPrimaryTranslations(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/configuration/primary_translations`,
    });
  }

  // Timezones
  async configurationTimezones(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/configuration/timezones`,
    });
  }

  // Details
  async creditDetails(credit_id: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/credit/${credit_id}`,
    });
  }

  // Movie
  async discoverMovie(certification?: string, certification.gte?: string, certification.lte?: string, certification_country?: string, include_adult?: boolean, include_video?: boolean, language?: string, page?: number, primary_release_year?: number, primary_release_date.gte?: string, primary_release_date.lte?: string, region?: string, release_date.gte?: string, release_date.lte?: string, sort_by?: string, vote_average.gte?: number, vote_average.lte?: number, vote_count.gte?: number, vote_count.lte?: number, watch_region?: string, with_cast?: string, with_companies?: string, with_crew?: string, with_genres?: string, with_keywords?: string, with_origin_country?: string, with_original_language?: string, with_people?: string, with_release_type?: number, with_runtime.gte?: number, with_runtime.lte?: number, with_watch_monetization_types?: string, with_watch_providers?: string, without_companies?: string, without_genres?: string, without_keywords?: string, without_watch_providers?: string, year?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/discover/movie?${certification ? `certification=${certification}&` : ''} + ${certification.gte ? `certification.gte=${certification.gte}&` : ''} + ${certification.lte ? `certification.lte=${certification.lte}&` : ''} + ${certification_country ? `certification_country=${certification_country}&` : ''} + ${include_adult ? `include_adult=${include_adult}&` : ''} + ${include_video ? `include_video=${include_video}&` : ''} + ${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${primary_release_year ? `primary_release_year=${primary_release_year}&` : ''} + ${primary_release_date.gte ? `primary_release_date.gte=${primary_release_date.gte}&` : ''} + ${primary_release_date.lte ? `primary_release_date.lte=${primary_release_date.lte}&` : ''} + ${region ? `region=${region}&` : ''} + ${release_date.gte ? `release_date.gte=${release_date.gte}&` : ''} + ${release_date.lte ? `release_date.lte=${release_date.lte}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''} + ${vote_average.gte ? `vote_average.gte=${vote_average.gte}&` : ''} + ${vote_average.lte ? `vote_average.lte=${vote_average.lte}&` : ''} + ${vote_count.gte ? `vote_count.gte=${vote_count.gte}&` : ''} + ${vote_count.lte ? `vote_count.lte=${vote_count.lte}&` : ''} + ${watch_region ? `watch_region=${watch_region}&` : ''} + ${with_cast ? `with_cast=${with_cast}&` : ''} + ${with_companies ? `with_companies=${with_companies}&` : ''} + ${with_crew ? `with_crew=${with_crew}&` : ''} + ${with_genres ? `with_genres=${with_genres}&` : ''} + ${with_keywords ? `with_keywords=${with_keywords}&` : ''} + ${with_origin_country ? `with_origin_country=${with_origin_country}&` : ''} + ${with_original_language ? `with_original_language=${with_original_language}&` : ''} + ${with_people ? `with_people=${with_people}&` : ''} + ${with_release_type ? `with_release_type=${with_release_type}&` : ''} + ${with_runtime.gte ? `with_runtime.gte=${with_runtime.gte}&` : ''} + ${with_runtime.lte ? `with_runtime.lte=${with_runtime.lte}&` : ''} + ${with_watch_monetization_types ? `with_watch_monetization_types=${with_watch_monetization_types}&` : ''} + ${with_watch_providers ? `with_watch_providers=${with_watch_providers}&` : ''} + ${without_companies ? `without_companies=${without_companies}&` : ''} + ${without_genres ? `without_genres=${without_genres}&` : ''} + ${without_keywords ? `without_keywords=${without_keywords}&` : ''} + ${without_watch_providers ? `without_watch_providers=${without_watch_providers}&` : ''} + ${year ? `year=${year}&` : ''}`,
    });
  }

  // TV
  async discoverTv(air_date.gte?: string, air_date.lte?: string, first_air_date_year?: number, first_air_date.gte?: string, first_air_date.lte?: string, include_adult?: boolean, include_null_first_air_dates?: boolean, language?: string, page?: number, screened_theatrically?: boolean, sort_by?: string, timezone?: string, vote_average.gte?: number, vote_average.lte?: number, vote_count.gte?: number, vote_count.lte?: number, watch_region?: string, with_companies?: string, with_genres?: string, with_keywords?: string, with_networks?: number, with_origin_country?: string, with_original_language?: string, with_runtime.gte?: number, with_runtime.lte?: number, with_status?: string, with_watch_monetization_types?: string, with_watch_providers?: string, without_companies?: string, without_genres?: string, without_keywords?: string, without_watch_providers?: string, with_type?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/discover/tv?${air_date.gte ? `air_date.gte=${air_date.gte}&` : ''} + ${air_date.lte ? `air_date.lte=${air_date.lte}&` : ''} + ${first_air_date_year ? `first_air_date_year=${first_air_date_year}&` : ''} + ${first_air_date.gte ? `first_air_date.gte=${first_air_date.gte}&` : ''} + ${first_air_date.lte ? `first_air_date.lte=${first_air_date.lte}&` : ''} + ${include_adult ? `include_adult=${include_adult}&` : ''} + ${include_null_first_air_dates ? `include_null_first_air_dates=${include_null_first_air_dates}&` : ''} + ${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${screened_theatrically ? `screened_theatrically=${screened_theatrically}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''} + ${timezone ? `timezone=${timezone}&` : ''} + ${vote_average.gte ? `vote_average.gte=${vote_average.gte}&` : ''} + ${vote_average.lte ? `vote_average.lte=${vote_average.lte}&` : ''} + ${vote_count.gte ? `vote_count.gte=${vote_count.gte}&` : ''} + ${vote_count.lte ? `vote_count.lte=${vote_count.lte}&` : ''} + ${watch_region ? `watch_region=${watch_region}&` : ''} + ${with_companies ? `with_companies=${with_companies}&` : ''} + ${with_genres ? `with_genres=${with_genres}&` : ''} + ${with_keywords ? `with_keywords=${with_keywords}&` : ''} + ${with_networks ? `with_networks=${with_networks}&` : ''} + ${with_origin_country ? `with_origin_country=${with_origin_country}&` : ''} + ${with_original_language ? `with_original_language=${with_original_language}&` : ''} + ${with_runtime.gte ? `with_runtime.gte=${with_runtime.gte}&` : ''} + ${with_runtime.lte ? `with_runtime.lte=${with_runtime.lte}&` : ''} + ${with_status ? `with_status=${with_status}&` : ''} + ${with_watch_monetization_types ? `with_watch_monetization_types=${with_watch_monetization_types}&` : ''} + ${with_watch_providers ? `with_watch_providers=${with_watch_providers}&` : ''} + ${without_companies ? `without_companies=${without_companies}&` : ''} + ${without_genres ? `without_genres=${without_genres}&` : ''} + ${without_keywords ? `without_keywords=${without_keywords}&` : ''} + ${without_watch_providers ? `without_watch_providers=${without_watch_providers}&` : ''} + ${with_type ? `with_type=${with_type}&` : ''}`,
    });
  }

  // Find By ID
  async findById(external_id: string, external_source?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/find/${external_id}?${external_source ? `external_source=${external_source}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Movie List
  async genreMovieList(language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/genre/movie/list?${language ? `language=${language}&` : ''}`,
    });
  }

  // TV List
  async genreTvList(language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/genre/tv/list?${language ? `language=${language}&` : ''}`,
    });
  }

  // Rated Movies
  async guestSessionRatedMovies(guest_session_id: string, language?: string, page?: number, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/guest_session/${guest_session_id}/rated/movies?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Rated TV
  async guestSessionRatedTv(guest_session_id: string, language?: string, page?: number, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/guest_session/${guest_session_id}/rated/tv?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Rated TV Episodes
  async guestSessionRatedTvEpisodes(guest_session_id: string, language?: string, page?: number, sort_by?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/guest_session/${guest_session_id}/rated/tv/episodes?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${sort_by ? `sort_by=${sort_by}&` : ''}`,
    });
  }

  // Details
  async keywordDetails(keyword_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/keyword/${keyword_id}`,
    });
  }

  // Movies
  async keywordMovies(keyword_id: string, include_adult?: boolean, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/keyword/${keyword_id}/movies?${include_adult ? `include_adult=${include_adult}&` : ''} + ${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Add Movie
  async listAddMovie(list_id: number, session_id?: string): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/list/${list_id}/add_item?${session_id ? `session_id=${session_id}&` : ''}`,
      data: body
    });
  }

  // Check Item Status
  async listCheckItemStatus(list_id: number, language?: string, movie_id?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/list/${list_id}/item_status?${language ? `language=${language}&` : ''} + ${movie_id ? `movie_id=${movie_id}&` : ''}`,
    });
  }

  // Clear
  async listClear(list_id: number, session_id?: string, confirm?: boolean): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/list/${list_id}/clear?${session_id ? `session_id=${session_id}&` : ''} + ${confirm ? `confirm=${confirm}&` : ''}`,
      data: body
    });
  }

  // Create
  async listCreate(session_id?: string): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/list?${session_id ? `session_id=${session_id}&` : ''}`,
      data: body
    });
  }

  // Delete
  async listDelete(list_id: number, session_id?: string): Promise<any> {
    return this.request({
      method: 'DELETE',
      url: `/3/list/${list_id}?${session_id ? `session_id=${session_id}&` : ''}`,
    });
  }

  // Details
  async listDetails(list_id: number, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/list/${list_id}?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Remove Movie
  async listRemoveMovie(list_id: number, session_id?: string): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/list/${list_id}/remove_item?${session_id ? `session_id=${session_id}&` : ''}`,
      data: body
    });
  }

  // Now Playing
  async movieNowPlayingList(language?: string, page?: number, region?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/now_playing?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${region ? `region=${region}&` : ''}`,
    });
  }

  // Popular
  async moviePopularList(language?: string, page?: number, region?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/popular?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${region ? `region=${region}&` : ''}`,
    });
  }

  // Top Rated
  async movieTopRatedList(language?: string, page?: number, region?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/top_rated?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${region ? `region=${region}&` : ''}`,
    });
  }

  // Upcoming
  async movieUpcomingList(language?: string, page?: number, region?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/upcoming?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${region ? `region=${region}&` : ''}`,
    });
  }

  // Details
  async movieDetails(movie_id: number, append_to_response?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}?${append_to_response ? `append_to_response=${append_to_response}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Account States
  async movieAccountStates(movie_id: number, session_id?: string, guest_session_id?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/account_states?${session_id ? `session_id=${session_id}&` : ''} + ${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''}`,
    });
  }

  // Alternative Titles
  async movieAlternativeTitles(movie_id: number, country?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/alternative_titles?${country ? `country=${country}&` : ''}`,
    });
  }

  // Changes
  async movieChanges(movie_id: number, end_date?: string, page?: number, start_date?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/changes?${end_date ? `end_date=${end_date}&` : ''} + ${page ? `page=${page}&` : ''} + ${start_date ? `start_date=${start_date}&` : ''}`,
    });
  }

  // Credits
  async movieCredits(movie_id: number, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/credits?${language ? `language=${language}&` : ''}`,
    });
  }

  // External IDs
  async movieExternalIds(movie_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/external_ids`,
    });
  }

  // Images
  async movieImages(movie_id: number, include_image_language?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/images?${include_image_language ? `include_image_language=${include_image_language}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Keywords
  async movieKeywords(movie_id: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/keywords`,
    });
  }

  // Latest
  async movieLatestId(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/latest`,
    });
  }

  // Lists
  async movieLists(movie_id: number, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/lists?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Recommendations
  async movieRecommendations(movie_id: number, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/recommendations?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Release Dates
  async movieReleaseDates(movie_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/release_dates`,
    });
  }

  // Reviews
  async movieReviews(movie_id: number, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/reviews?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Similar
  async movieSimilar(movie_id: number, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/similar?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Translations
  async movieTranslations(movie_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/translations`,
    });
  }

  // Videos
  async movieVideos(movie_id: number, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/videos?${language ? `language=${language}&` : ''}`,
    });
  }

  // Watch Providers
  async movieWatchProviders(movie_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/movie/${movie_id}/watch/providers`,
    });
  }

  // Add Rating
  async movieAddRating(movie_id: number, guest_session_id?: string, session_id?: string): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/movie/${movie_id}/rating?${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''}`,
      data: body
    });
  }

  // Delete Rating
  async movieDeleteRating(movie_id: number, guest_session_id?: string, session_id?: string): Promise<any> {
    return this.request({
      method: 'DELETE',
      url: `/3/movie/${movie_id}/rating?${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''}`,
    });
  }

  // Details
  async networkDetails(network_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/network/${network_id}`,
    });
  }

  // Alternative Names
  async detailsCopy(network_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/network/${network_id}/alternative_names`,
    });
  }

  // Images
  async alternativeNamesCopy(network_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/network/${network_id}/images`,
    });
  }

  // Popular
  async personPopularList(language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/popular?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Details
  async personDetails(person_id: number, append_to_response?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/${person_id}?${append_to_response ? `append_to_response=${append_to_response}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Changes
  async personChanges(person_id: number, end_date?: string, page?: number, start_date?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/${person_id}/changes?${end_date ? `end_date=${end_date}&` : ''} + ${page ? `page=${page}&` : ''} + ${start_date ? `start_date=${start_date}&` : ''}`,
    });
  }

  // Combined Credits
  async personCombinedCredits(person_id: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/${person_id}/combined_credits?${language ? `language=${language}&` : ''}`,
    });
  }

  // External IDs
  async personExternalIds(person_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/${person_id}/external_ids`,
    });
  }

  // Images
  async personImages(person_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/${person_id}/images`,
    });
  }

  // Latest
  async personLatestId(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/latest`,
    });
  }

  // Movie Credits
  async personMovieCredits(person_id: number, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/${person_id}/movie_credits?${language ? `language=${language}&` : ''}`,
    });
  }

  // TV Credits
  async personTvCredits(person_id: number, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/${person_id}/tv_credits?${language ? `language=${language}&` : ''}`,
    });
  }

  // Tagged Images
  async personTaggedImages(person_id: number, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/${person_id}/tagged_images?${page ? `page=${page}&` : ''}`,
    });
  }

  // Translations
  async translations(person_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/person/${person_id}/translations`,
    });
  }

  // Details
  async reviewDetails(review_id: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/review/${review_id}`,
    });
  }

  // Collection
  async searchCollection(query?: string, include_adult?: boolean, language?: string, page?: number, region?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/search/collection?${query ? `query=${query}&` : ''} + ${include_adult ? `include_adult=${include_adult}&` : ''} + ${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${region ? `region=${region}&` : ''}`,
    });
  }

  // Company
  async searchCompany(query?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/search/company?${query ? `query=${query}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Keyword
  async searchKeyword(query?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/search/keyword?${query ? `query=${query}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Movie
  async searchMovie(query?: string, include_adult?: boolean, language?: string, primary_release_year?: string, page?: number, region?: string, year?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/search/movie?${query ? `query=${query}&` : ''} + ${include_adult ? `include_adult=${include_adult}&` : ''} + ${language ? `language=${language}&` : ''} + ${primary_release_year ? `primary_release_year=${primary_release_year}&` : ''} + ${page ? `page=${page}&` : ''} + ${region ? `region=${region}&` : ''} + ${year ? `year=${year}&` : ''}`,
    });
  }

  // Multi
  async searchMulti(query?: string, include_adult?: boolean, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/search/multi?${query ? `query=${query}&` : ''} + ${include_adult ? `include_adult=${include_adult}&` : ''} + ${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Person
  async searchPerson(query?: string, include_adult?: boolean, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/search/person?${query ? `query=${query}&` : ''} + ${include_adult ? `include_adult=${include_adult}&` : ''} + ${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // TV
  async searchTv(query?: string, first_air_date_year?: number, include_adult?: boolean, language?: string, page?: number, year?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/search/tv?${query ? `query=${query}&` : ''} + ${first_air_date_year ? `first_air_date_year=${first_air_date_year}&` : ''} + ${include_adult ? `include_adult=${include_adult}&` : ''} + ${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${year ? `year=${year}&` : ''}`,
    });
  }

  // All
  async trendingAll(time_window: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/trending/all/${time_window}?${language ? `language=${language}&` : ''}`,
    });
  }

  // Movies
  async trendingMovies(time_window: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/trending/movie/${time_window}?${language ? `language=${language}&` : ''}`,
    });
  }

  // People
  async trendingPeople(time_window: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/trending/person/${time_window}?${language ? `language=${language}&` : ''}`,
    });
  }

  // TV
  async trendingTv(time_window: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/trending/tv/${time_window}?${language ? `language=${language}&` : ''}`,
    });
  }

  // Airing Today
  async tvSeriesAiringTodayList(language?: string, page?: number, timezone?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/airing_today?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${timezone ? `timezone=${timezone}&` : ''}`,
    });
  }

  // On The Air
  async tvSeriesOnTheAirList(language?: string, page?: number, timezone?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/on_the_air?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''} + ${timezone ? `timezone=${timezone}&` : ''}`,
    });
  }

  // Popular
  async tvSeriesPopularList(language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/popular?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Top Rated
  async tvSeriesTopRatedList(language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/top_rated?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Details
  async tvSeriesDetails(series_id: number, append_to_response?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}?${append_to_response ? `append_to_response=${append_to_response}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Account States
  async tvSeriesAccountStates(series_id: number, session_id?: string, guest_session_id?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/account_states?${session_id ? `session_id=${session_id}&` : ''} + ${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''}`,
    });
  }

  // Aggregate Credits
  async tvSeriesAggregateCredits(series_id: number, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/aggregate_credits?${language ? `language=${language}&` : ''}`,
    });
  }

  // Alternative Titles
  async tvSeriesAlternativeTitles(series_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/alternative_titles`,
    });
  }

  // Changes
  async tvSeriesChanges(series_id: number, end_date?: string, page?: number, start_date?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/changes?${end_date ? `end_date=${end_date}&` : ''} + ${page ? `page=${page}&` : ''} + ${start_date ? `start_date=${start_date}&` : ''}`,
    });
  }

  // Content Ratings
  async tvSeriesContentRatings(series_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/content_ratings`,
    });
  }

  // Credits
  async tvSeriesCredits(series_id: number, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/credits?${language ? `language=${language}&` : ''}`,
    });
  }

  // Episode Groups
  async tvSeriesEpisodeGroups(series_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/episode_groups`,
    });
  }

  // External IDs
  async tvSeriesExternalIds(series_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/external_ids`,
    });
  }

  // Images
  async tvSeriesImages(series_id: number, include_image_language?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/images?${include_image_language ? `include_image_language=${include_image_language}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Keywords
  async tvSeriesKeywords(series_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/keywords`,
    });
  }

  // Latest
  async tvSeriesLatestId(): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/latest`,
    });
  }

  // Lists
  async listsCopy(series_id: number, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/lists?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Recommendations
  async tvSeriesRecommendations(series_id: number, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/recommendations?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Reviews
  async tvSeriesReviews(series_id: number, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/reviews?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Screened Theatrically
  async tvSeriesScreenedTheatrically(series_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/screened_theatrically`,
    });
  }

  // Similar
  async tvSeriesSimilar(series_id: string, language?: string, page?: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/similar?${language ? `language=${language}&` : ''} + ${page ? `page=${page}&` : ''}`,
    });
  }

  // Translations
  async tvSeriesTranslations(series_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/translations`,
    });
  }

  // Videos
  async tvSeriesVideos(series_id: number, include_video_language?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/videos?${include_video_language ? `include_video_language=${include_video_language}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Watch Providers
  async tvSeriesWatchProviders(series_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/watch/providers`,
    });
  }

  // Add Rating
  async tvSeriesAddRating(series_id: number, guest_session_id?: string, session_id?: string): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/tv/${series_id}/rating?${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''}`,
      data: body
    });
  }

  // Delete Rating
  async tvSeriesDeleteRating(series_id: number, guest_session_id?: string, session_id?: string): Promise<any> {
    return this.request({
      method: 'DELETE',
      url: `/3/tv/${series_id}/rating?${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''}`,
    });
  }

  // Details
  async tvSeasonDetails(series_id: number, season_number: number, append_to_response?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}?${append_to_response ? `append_to_response=${append_to_response}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Account States
  async tvSeasonAccountStates(series_id: number, session_id?: string, guest_session_id?: string, season_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/account_states?${session_id ? `session_id=${session_id}&` : ''} + ${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''}`,
    });
  }

  // Aggregate Credits
  async tvSeasonAggregateCredits(series_id: number, language?: string, season_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/aggregate_credits?${language ? `language=${language}&` : ''}`,
    });
  }

  // Changes
  async tvSeasonChangesById(end_date?: string, page?: number, start_date?: string, season_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/season/${season_id}/changes?${end_date ? `end_date=${end_date}&` : ''} + ${page ? `page=${page}&` : ''} + ${start_date ? `start_date=${start_date}&` : ''}`,
    });
  }

  // Credits
  async tvSeasonCredits(series_id: number, season_number: number, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/credits?${language ? `language=${language}&` : ''}`,
    });
  }

  // External IDs
  async tvSeasonExternalIds(series_id: number, season_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/external_ids`,
    });
  }

  // Images
  async tvSeasonImages(series_id: number, include_image_language?: string, language?: string, season_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/images?${include_image_language ? `include_image_language=${include_image_language}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Translations
  async tvSeasonTranslations(series_id: number, season_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/translations`,
    });
  }

  // Videos
  async tvSeasonVideos(series_id: number, include_video_language?: string, language?: string, season_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/videos?${include_video_language ? `include_video_language=${include_video_language}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Watch Providers
  async tvSeasonWatchProviders(series_id: number, language?: string, season_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/watch/providers?${language ? `language=${language}&` : ''}`,
    });
  }

  // Details
  async tvEpisodeDetails(series_id: number, season_number: number, episode_number: number, append_to_response?: string, language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/episode/${episode_number}?${append_to_response ? `append_to_response=${append_to_response}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Account States
  async tvEpisodeAccountStates(series_id: number, session_id?: string, season_number: number, episode_number: number, guest_session_id?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/episode/${episode_number}/account_states?${session_id ? `session_id=${session_id}&` : ''} + ${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''}`,
    });
  }

  // Changes
  async tvEpisodeChangesById(episode_id: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/episode/${episode_id}/changes`,
    });
  }

  // Credits
  async tvEpisodeCredits(series_id: number, season_number: number, language?: string, episode_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/episode/${episode_number}/credits?${language ? `language=${language}&` : ''}`,
    });
  }

  // External IDs
  async tvEpisodeExternalIds(series_id: number, season_number: number, episode_number: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/episode/${episode_number}/external_ids`,
    });
  }

  // Images
  async tvEpisodeImages(series_id: number, include_image_language?: string, language?: string, season_number: number, episode_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/episode/${episode_number}/images?${include_image_language ? `include_image_language=${include_image_language}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Translations
  async tvEpisodeTranslations(series_id: number, season_number: number, episode_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/episode/${episode_number}/translations`,
    });
  }

  // Videos
  async tvEpisodeVideos(series_id: number, include_video_language?: string, language?: string, season_number: number, episode_number: number): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/${series_id}/season/${season_number}/episode/${episode_number}/videos?${include_video_language ? `include_video_language=${include_video_language}&` : ''} + ${language ? `language=${language}&` : ''}`,
    });
  }

  // Add Rating
  async tvEpisodeAddRating(series_id: number, guest_session_id?: string, session_id?: string, season_number: number, episode_number: number): Promise<any> {
    return this.request({
      method: 'POST',
      url: `/3/tv/${series_id}/season/${season_number}/episode/${episode_number}/rating?${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''}`,
      data: body
    });
  }

  // Delete Rating
  async tvEpisodeDeleteRating(series_id: number, guest_session_id?: string, session_id?: string, season_number: number, episode_number: number): Promise<any> {
    return this.request({
      method: 'DELETE',
      url: `/3/tv/${series_id}/season/${season_number}/episode/${episode_number}/rating?${guest_session_id ? `guest_session_id=${guest_session_id}&` : ''} + ${session_id ? `session_id=${session_id}&` : ''}`,
    });
  }

  // Details
  async tvEpisodeGroupDetails(tv_episode_group_id: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/tv/episode_group/${tv_episode_group_id}`,
    });
  }

  // Available Regions
  async watchProvidersAvailableRegions(language?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/watch/providers/regions?${language ? `language=${language}&` : ''}`,
    });
  }

  // Movie Providers
  async watchProvidersMovieList(language?: string, watch_region?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/watch/providers/movie?${language ? `language=${language}&` : ''} + ${watch_region ? `watch_region=${watch_region}&` : ''}`,
    });
  }

  // TV Providers
  async watchProviderTvList(language?: string, watch_region?: string): Promise<any> {
    return this.request({
      method: 'GET',
      url: `/3/watch/providers/tv?${language ? `language=${language}&` : ''} + ${watch_region ? `watch_region=${watch_region}&` : ''}`,
    });
  }

}

export default APIClient;
