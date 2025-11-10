/**
 * Generated TypeScript Schema from OpenAPI
 * Source: TMDBM-openapi.json
 * Generated: 2025-11-08T07:23:13.127Z
 * OpenAPI Version: 3.1.0
 * API Title: tmdb-api
 * API Version: 3
 */

// Operation Response Types
export interface Authenticationvalidatekeyresponse200 {
  success?: boolean;
  status_code?: number;
  status_message?: string;
}

export interface Authenticationvalidatekeyresponse401 {
  status_code?: number;
  status_message?: string;
  success?: boolean;
}

export interface Accountdetailsresponse200 {
  avatar?: export interface Avatar {
    gravatar?: export interface Gravatar {
      hash?: string;
    };
    tmdb?: export interface Tmdb {
      avatar_path?: string;
    };
  };
  id?: number;
  iso_639_1?: string;
  iso_3166_1?: string;
  name?: string;
  include_adult?: boolean;
  username?: string;
}

export interface Accountaddfavoriteresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Accountaddtowatchlistresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Accountgetfavoritesresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Accountfavoritetvresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    first_air_date?: string;
    name?: string;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Accountlistsresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    description?: string;
    favorite_count?: number;
    id?: number;
    item_count?: number;
    iso_639_1?: string;
    list_type?: string;
    name?: string;
    poster_path?: any;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Accountratedmoviesresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
    rating?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Accountratedtvresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    first_air_date?: string;
    name?: string;
    vote_average?: number;
    vote_count?: number;
    rating?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Accountratedtvepisodesresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    air_date?: string;
    episode_number?: number;
    id?: number;
    name?: string;
    overview?: string;
    production_code?: string;
    runtime?: number;
    season_number?: number;
    show_id?: number;
    still_path?: string;
    vote_average?: number;
    vote_count?: number;
    rating?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Accountwatchlistmoviesresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Accountwatchlisttvresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    first_air_date?: string;
    name?: string;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Authenticationcreateguestsessionresponse200 {
  success?: boolean;
  guest_session_id?: string;
  expires_at?: string;
}

export interface Authenticationcreaterequesttokenresponse200 {
  success?: boolean;
  expires_at?: string;
  request_token?: string;
}

export interface Authenticationcreatesessionresponse200 {
  success?: boolean;
  session_id?: string;
}

export interface Authenticationcreatesessionfromv4tokenresponse200 {
  success?: boolean;
  session_id?: string;
}

export interface Authenticationcreatesessionfromloginresponse200 {
  success?: boolean;
  expires_at?: string;
  request_token?: string;
}

export interface Authenticationdeletesessionresponse200 {
  success?: boolean;
}

export interface Certificationmovielistresponse200 {
  certifications?: export interface Certifications {
    AU?: export interface Auitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    BG?: export interface Bgitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    BR?: export interface Britem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    CA?: export interface Caitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    CA-QC?: export interface CaQcitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    DE?: export interface Deitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    DK?: export interface Dkitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    ES?: export interface Esitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    FI?: export interface Fiitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    FR?: export interface Fritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    GB?: export interface Gbitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    HU?: export interface Huitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    IN?: export interface Initem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    IT?: export interface Ititem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    LT?: export interface Ltitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    MY?: export interface Myitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    NL?: export interface Nlitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    NO?: export interface Noitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    NZ?: export interface Nzitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    PH?: export interface Phitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    PT?: export interface Ptitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    RU?: export interface Ruitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    SE?: export interface Seitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    US?: export interface Usitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    KR?: export interface Kritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    SK?: export interface Skitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    TH?: export interface Thitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    MX?: export interface Mxitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    ID?: export interface Iditem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    TR?: export interface Tritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    AR?: export interface Aritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    GR?: export interface Gritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    TW?: export interface Twitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    ZA?: export interface Zaitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    SG?: export interface Sgitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    IE?: export interface Ieitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    PR?: export interface Pritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    JP?: export interface Jpitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    VI?: export interface Viitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    CH?: export interface Chitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    IL?: export interface Ilitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    HK?: export interface Hkitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    MO?: export interface Moitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    LV?: export interface Lvitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    LU?: export interface Luitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
  };
}

export interface Certificationstvlistresponse200 {
  certifications?: export interface Certifications {
    AU?: export interface Auitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    BR?: export interface Britem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    CA?: export interface Caitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    CA-QC?: export interface CaQcitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    DE?: export interface Deitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    ES?: export interface Esitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    FR?: export interface Fritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    GB?: export interface Gbitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    HU?: export interface Huitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    KR?: export interface Kritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    LT?: export interface Ltitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    NL?: export interface Nlitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    PH?: export interface Phitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    PT?: export interface Ptitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    RU?: export interface Ruitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    SK?: export interface Skitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    TH?: export interface Thitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    US?: export interface Usitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    IT?: export interface Ititem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    FI?: export interface Fiitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    MY?: export interface Myitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    NZ?: export interface Nzitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    NO?: export interface Noitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    BG?: export interface Bgitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    MX?: export interface Mxitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    IN?: export interface Initem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    DK?: export interface Dkitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    SE?: export interface Seitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    ID?: export interface Iditem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    TR?: export interface Tritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    AR?: export interface Aritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    PL?: export interface Plitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    MA?: export interface Maitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    GR?: export interface Gritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    IL?: export interface Ilitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    TW?: export interface Twitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    ZA?: export interface Zaitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    SG?: export interface Sgitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    PR?: export interface Pritem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
    VI?: export interface Viitem {
      certification?: string;
      meaning?: string;
      order?: number;
    }[];
  };
}

export interface Changesmovielistresponse200 {
  results?: export interface Resultsitem {
    id?: number;
    adult?: boolean;
  }[];
  page?: number;
  total_pages?: number;
  total_results?: number;
}

export interface Changespeoplelistresponse200 {
  results?: export interface Resultsitem {
    id?: number;
    adult?: boolean;
  }[];
  page?: number;
  total_pages?: number;
  total_results?: number;
}

export interface Changestvlistresponse200 {
  results?: export interface Resultsitem {
    id?: number;
    adult?: boolean;
  }[];
  page?: number;
  total_pages?: number;
  total_results?: number;
}

export interface Collectiondetailsresponse200 {
  id?: number;
  name?: string;
  original_language?: string;
  original_name?: string;
  overview?: string;
  poster_path?: string;
  backdrop_path?: string;
  parts?: export interface Partsitem {
    adult?: boolean;
    backdrop_path?: string;
    id?: number;
    name?: string;
    original_name?: string;
    overview?: string;
    poster_path?: string;
    media_type?: string;
    original_language?: string;
    genre_ids?: number[];
    popularity?: number;
    release_date?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
}

export interface Collectionimagesresponse200 {
  id?: number;
  backdrops?: export interface Backdropsitem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: any;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
  posters?: export interface Postersitem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: string;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
}

export interface Collectiontranslationsresponse200 {
  id?: number;
  translations?: export interface Translationsitem {
    iso_3166_1?: string;
    iso_639_1?: string;
    name?: string;
    english_name?: string;
    data?: export interface Data {
      title?: string;
      overview?: string;
      homepage?: string;
    };
  }[];
}

export interface Companydetailsresponse200 {
  description?: string;
  headquarters?: string;
  homepage?: string;
  id?: number;
  logo_path?: string;
  name?: string;
  origin_country?: string;
  parent_company?: any;
}

export interface Companyalternativenamesresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    name?: string;
    type?: string;
  }[];
}

export interface Companyimagesresponse200 {
  id?: number;
  logos?: export interface Logositem {
    aspect_ratio?: number;
    file_path?: string;
    height?: number;
    id?: string;
    file_type?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
}

export interface Configurationdetailsresponse200 {
  images?: export interface Images {
    base_url?: string;
    secure_base_url?: string;
    backdrop_sizes?: string[];
    logo_sizes?: string[];
    poster_sizes?: string[];
    profile_sizes?: string[];
    still_sizes?: string[];
  };
  change_keys?: string[];
}

export interface Configurationcountriesresponse200item {
  iso_3166_1?: string;
  english_name?: string;
  native_name?: string;
}[]

export interface Configurationjobsresponse200item {
  department?: string;
  jobs?: string[];
}[]

export interface Configurationlanguagesresponse200item {
  iso_639_1?: string;
  english_name?: string;
  name?: string;
}[]

string[]

export interface Configurationtimezonesresponse200item {
  iso_3166_1?: string;
  zones?: string[];
}[]

export interface Creditdetailsresponse200 {
  credit_type?: string;
  department?: string;
  job?: string;
  media?: export interface Media {
    adult?: boolean;
    backdrop_path?: string;
    id?: number;
    name?: string;
    original_language?: string;
    original_name?: string;
    overview?: string;
    poster_path?: string;
    media_type?: string;
    genre_ids?: number[];
    popularity?: number;
    first_air_date?: string;
    vote_average?: number;
    vote_count?: number;
    origin_country?: string[];
    character?: string;
    episodes?: any[];
    seasons?: export interface Seasonsitem {
      air_date?: string;
      episode_count?: number;
      id?: number;
      name?: string;
      overview?: string;
      poster_path?: string;
      season_number?: number;
      show_id?: number;
    }[];
  };
  media_type?: string;
  id?: string;
  person?: export interface Person {
    adult?: boolean;
    id?: number;
    name?: string;
    original_name?: string;
    media_type?: string;
    popularity?: number;
    gender?: number;
    known_for_department?: string;
    profile_path?: string;
  };
}

export interface Discovermovieresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Discovertvresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    backdrop_path?: string;
    first_air_date?: string;
    genre_ids?: number[];
    id?: number;
    name?: string;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Findbyidresponse200 {
  movie_results?: export interface MovieResultsitem {
    adult?: boolean;
    backdrop_path?: string;
    id?: number;
    title?: string;
    original_language?: string;
    original_title?: string;
    overview?: string;
    poster_path?: string;
    media_type?: string;
    genre_ids?: number[];
    popularity?: number;
    release_date?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  person_results?: any[];
  tv_results?: any[];
  tv_episode_results?: any[];
  tv_season_results?: any[];
}

export interface Genremovielistresponse200 {
  genres?: export interface Genresitem {
    id?: number;
    name?: string;
  }[];
}

export interface Genretvlistresponse200 {
  genres?: export interface Genresitem {
    id?: number;
    name?: string;
  }[];
}

export interface Guestsessionratedmoviesresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
    rating?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Guestsessionratedtvresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    first_air_date?: string;
    name?: string;
    vote_average?: number;
    vote_count?: number;
    rating?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Guestsessionratedtvepisodesresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    air_date?: string;
    episode_number?: number;
    id?: number;
    name?: string;
    overview?: string;
    production_code?: string;
    runtime?: number;
    season_number?: number;
    show_id?: number;
    still_path?: string;
    vote_average?: number;
    vote_count?: number;
    rating?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Keyworddetailsresponse200 {
  id?: number;
  name?: string;
}

export interface Keywordmoviesresponse200 {
  id?: number;
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Listaddmovieresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Listcheckitemstatusresponse200 {
  id?: number;
  item_present?: boolean;
}

export interface Listclearresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Listcreateresponse200 {
  status_message?: string;
  success?: boolean;
  status_code?: number;
  list_id?: number;
}

export interface Listdeleteresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Listdetailsresponse200 {
  created_by?: string;
  description?: string;
  favorite_count?: number;
  id?: string;
  items?: export interface Itemsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    media_type?: string;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  item_count?: number;
  iso_639_1?: string;
  name?: string;
  poster_path?: string;
}

export interface Listremovemovieresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Movienowplayinglistresponse200 {
  dates?: export interface Dates {
    maximum?: string;
    minimum?: string;
  };
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Moviepopularlistresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Movietopratedlistresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Movieupcominglistresponse200 {
  dates?: export interface Dates {
    maximum?: string;
    minimum?: string;
  };
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Moviedetailsresponse200 {
  adult?: boolean;
  backdrop_path?: string;
  belongs_to_collection?: any;
  budget?: number;
  genres?: export interface Genresitem {
    id?: number;
    name?: string;
  }[];
  homepage?: string;
  id?: number;
  imdb_id?: string;
  original_language?: string;
  original_title?: string;
  overview?: string;
  popularity?: number;
  poster_path?: string;
  production_companies?: export interface ProductionCompaniesitem {
    id?: number;
    logo_path?: string;
    name?: string;
    origin_country?: string;
  }[];
  production_countries?: export interface ProductionCountriesitem {
    iso_3166_1?: string;
    name?: string;
  }[];
  release_date?: string;
  revenue?: number;
  runtime?: number;
  spoken_languages?: export interface SpokenLanguagesitem {
    english_name?: string;
    iso_639_1?: string;
    name?: string;
  }[];
  status?: string;
  tagline?: string;
  title?: string;
  video?: boolean;
  vote_average?: number;
  vote_count?: number;
}

export interface Movieaccountstatesresponse200 {
  id?: number;
  favorite?: boolean;
  rated?: export interface Rated {
    value?: number;
  };
  watchlist?: boolean;
}

export interface Moviealternativetitlesresponse200 {
  id?: number;
  titles?: export interface Titlesitem {
    iso_3166_1?: string;
    title?: string;
    type?: string;
  }[];
}

export interface Moviechangesresponse200 {
  changes?: export interface Changesitem {
    key?: string;
    items?: export interface Itemsitem {
      id?: string;
      action?: string;
      time?: string;
      iso_639_1?: string;
      iso_3166_1?: string;
      value?: export interface Value {
        poster?: export interface Poster {
          file_path?: string;
        };
      };
    }[];
  }[];
}

export interface Moviecreditsresponse200 {
  id?: number;
  cast?: export interface Castitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    cast_id?: number;
    character?: string;
    credit_id?: string;
    order?: number;
  }[];
  crew?: export interface Crewitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    credit_id?: string;
    department?: string;
    job?: string;
  }[];
}

export interface Movieexternalidsresponse200 {
  id?: number;
  imdb_id?: string;
  wikidata_id?: any;
  facebook_id?: string;
  instagram_id?: any;
  twitter_id?: any;
}

export interface Movieimagesresponse200 {
  backdrops?: export interface Backdropsitem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: any;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
  id?: number;
  logos?: export interface Logositem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: string;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
  posters?: export interface Postersitem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: string;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
}

export interface Moviekeywordsresponse200 {
  id?: number;
  keywords?: export interface Keywordsitem {
    id?: number;
    name?: string;
  }[];
}

export interface Movielatestidresponse200 {
  adult?: boolean;
  backdrop_path?: any;
  belongs_to_collection?: any;
  budget?: number;
  genres?: any[];
  homepage?: string;
  id?: number;
  imdb_id?: any;
  original_language?: string;
  original_title?: string;
  overview?: string;
  popularity?: number;
  poster_path?: any;
  production_companies?: any[];
  production_countries?: any[];
  release_date?: string;
  revenue?: number;
  runtime?: number;
  spoken_languages?: any[];
  status?: string;
  tagline?: string;
  title?: string;
  video?: boolean;
  vote_average?: number;
  vote_count?: number;
}

export interface Movielistsresponse200 {
  id?: number;
  page?: number;
  results?: export interface Resultsitem {
    description?: string;
    favorite_count?: number;
    id?: number;
    item_count?: number;
    iso_639_1?: string;
    list_type?: string;
    name?: string;
    poster_path?: any;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Movierecommendationsresponse200 {
}

export interface Moviereleasedatesresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    iso_3166_1?: string;
    release_dates?: export interface ReleaseDatesitem {
      certification?: string;
      descriptors?: any[];
      iso_639_1?: string;
      note?: string;
      release_date?: string;
      type?: number;
    }[];
  }[];
}

export interface Moviereviewsresponse200 {
  id?: number;
  page?: number;
  results?: export interface Resultsitem {
    author?: string;
    author_details?: export interface AuthorDetails {
      name?: string;
      username?: string;
      avatar_path?: string;
      rating?: any;
    };
    content?: string;
    created_at?: string;
    id?: string;
    updated_at?: string;
    url?: string;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Moviesimilarresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Movietranslationsresponse200 {
  id?: number;
  translations?: export interface Translationsitem {
    iso_3166_1?: string;
    iso_639_1?: string;
    name?: string;
    english_name?: string;
    data?: export interface Data {
      homepage?: string;
      overview?: string;
      runtime?: number;
      tagline?: string;
      title?: string;
    };
  }[];
}

export interface Movievideosresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    iso_639_1?: string;
    iso_3166_1?: string;
    name?: string;
    key?: string;
    site?: string;
    size?: number;
    type?: string;
    official?: boolean;
    published_at?: string;
    id?: string;
  }[];
}

export interface Moviewatchprovidersresponse200 {
  id?: number;
  results?: export interface Results {
    AE?: export interface Ae {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AL?: export interface Al {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AR?: export interface Ar {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AT?: export interface At {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AU?: export interface Au {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BA?: export interface Ba {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BB?: export interface Bb {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BE?: export interface Be {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BG?: export interface Bg {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BH?: export interface Bh {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BO?: export interface Bo {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BR?: export interface Br {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BS?: export interface Bs {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CA?: export interface Ca {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CH?: export interface Ch {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CL?: export interface Cl {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CO?: export interface Co {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CR?: export interface Cr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CV?: export interface Cv {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CZ?: export interface Cz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DE?: export interface De {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DK?: export interface Dk {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DO?: export interface Do {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    EC?: export interface Ec {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    EE?: export interface Ee {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    EG?: export interface Eg {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ES?: export interface Es {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      ads?: export interface Adsitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    FI?: export interface Fi {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    FJ?: export interface Fj {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    FR?: export interface Fr {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GB?: export interface Gb {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GF?: export interface Gf {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GI?: export interface Gi {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GR?: export interface Gr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GT?: export interface Gt {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HK?: export interface Hk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HN?: export interface Hn {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HR?: export interface Hr {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      ads?: export interface Adsitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HU?: export interface Hu {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ID?: export interface Id {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IE?: export interface Ie {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IL?: export interface Il {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IN?: export interface In {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IQ?: export interface Iq {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IS?: export interface Is {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IT?: export interface It {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    JM?: export interface Jm {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    JO?: export interface Jo {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    JP?: export interface Jp {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    KR?: export interface Kr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    KW?: export interface Kw {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    LB?: export interface Lb {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    LI?: export interface Li {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    LT?: export interface Lt {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    LV?: export interface Lv {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MD?: export interface Md {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MK?: export interface Mk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MT?: export interface Mt {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MU?: export interface Mu {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MX?: export interface Mx {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MY?: export interface My {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MZ?: export interface Mz {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NL?: export interface Nl {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NO?: export interface No {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NZ?: export interface Nz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    OM?: export interface Om {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PA?: export interface Pa {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PE?: export interface Pe {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PH?: export interface Ph {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PK?: export interface Pk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PL?: export interface Pl {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PS?: export interface Ps {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PT?: export interface Pt {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PY?: export interface Py {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    QA?: export interface Qa {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    RO?: export interface Ro {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    RS?: export interface Rs {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    RU?: export interface Ru {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SA?: export interface Sa {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SE?: export interface Se {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SG?: export interface Sg {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SI?: export interface Si {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SK?: export interface Sk {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SM?: export interface Sm {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SV?: export interface Sv {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TH?: export interface Th {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TR?: export interface Tr {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TT?: export interface Tt {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TW?: export interface Tw {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    UG?: export interface Ug {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    US?: export interface Us {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    UY?: export interface Uy {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    VE?: export interface Ve {
      link?: string;
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    YE?: export interface Ye {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ZA?: export interface Za {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
  };
}

export interface Movieaddratingresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Moviedeleteratingresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Networkdetailsresponse200 {
  headquarters?: string;
  homepage?: string;
  id?: number;
  logo_path?: string;
  name?: string;
  origin_country?: string;
}

export interface Detailscopyresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    name?: string;
    type?: string;
  }[];
}

export interface Alternativenamescopyresponse200 {
  id?: number;
  logos?: export interface Logositem {
    aspect_ratio?: number;
    file_path?: string;
    height?: number;
    id?: string;
    file_type?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
}

export interface Personpopularlistresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for?: export interface KnownForitem {
      adult?: boolean;
      backdrop_path?: string;
      genre_ids?: number[];
      id?: number;
      media_type?: string;
      original_language?: string;
      original_title?: string;
      overview?: string;
      poster_path?: string;
      release_date?: string;
      title?: string;
      video?: boolean;
      vote_average?: number;
      vote_count?: number;
    }[];
    known_for_department?: string;
    name?: string;
    popularity?: number;
    profile_path?: string;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Persondetailsresponse200 {
  adult?: boolean;
  also_known_as?: string[];
  biography?: string;
  birthday?: string;
  deathday?: any;
  gender?: number;
  homepage?: any;
  id?: number;
  imdb_id?: string;
  known_for_department?: string;
  name?: string;
  place_of_birth?: string;
  popularity?: number;
  profile_path?: string;
}

export interface Personchangesresponse200 {
  changes?: export interface Changesitem {
    key?: string;
    items?: export interface Itemsitem {
      id?: string;
      action?: string;
      time?: string;
      iso_639_1?: string;
      iso_3166_1?: string;
      value?: string;
    }[];
  }[];
}

export interface Personcombinedcreditsresponse200 {
  cast?: export interface Castitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
    character?: string;
    credit_id?: string;
    order?: number;
    media_type?: string;
  }[];
  crew?: export interface Crewitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
    credit_id?: string;
    department?: string;
    job?: string;
    media_type?: string;
  }[];
  id?: number;
}

export interface Personexternalidsresponse200 {
  id?: number;
  freebase_mid?: string;
  freebase_id?: string;
  imdb_id?: string;
  tvrage_id?: number;
  wikidata_id?: string;
  facebook_id?: string;
  instagram_id?: string;
  tiktok_id?: string;
  twitter_id?: string;
  youtube_id?: any;
}

export interface Personimagesresponse200 {
  id?: number;
  profiles?: export interface Profilesitem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: any;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
}

export interface Personlatestidresponse200 {
  adult?: boolean;
  also_known_as?: any[];
  biography?: string;
  birthday?: any;
  deathday?: any;
  gender?: number;
  homepage?: any;
  id?: number;
  imdb_id?: any;
  known_for_department?: any;
  name?: string;
  place_of_birth?: any;
  popularity?: number;
  profile_path?: any;
}

export interface Personmoviecreditsresponse200 {
  cast?: export interface Castitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
    character?: string;
    credit_id?: string;
    order?: number;
  }[];
  crew?: export interface Crewitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
    credit_id?: string;
    department?: string;
    job?: string;
  }[];
  id?: number;
}

export interface Persontvcreditsresponse200 {
  cast?: export interface Castitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    first_air_date?: string;
    name?: string;
    vote_average?: number;
    vote_count?: number;
    character?: string;
    credit_id?: string;
    episode_count?: number;
  }[];
  crew?: export interface Crewitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    first_air_date?: string;
    name?: string;
    vote_average?: number;
    vote_count?: number;
    credit_id?: string;
    department?: string;
    episode_count?: number;
    job?: string;
  }[];
  id?: number;
}

export interface Persontaggedimagesresponse200 {
  id?: number;
  page?: number;
  results?: export interface Resultsitem {
    aspect_ratio?: number;
    file_path?: string;
    height?: number;
    id?: string;
    iso_639_1?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
    image_type?: string;
    media?: export interface Media {
      adult?: boolean;
      backdrop_path?: string;
      id?: number;
      title?: string;
      original_language?: string;
      original_title?: string;
      overview?: string;
      poster_path?: string;
      media_type?: string;
      genre_ids?: number[];
      popularity?: number;
      release_date?: string;
      video?: boolean;
      vote_average?: number;
      vote_count?: number;
    };
    media_type?: string;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Translationsresponse200 {
  id?: number;
  translations?: export interface Translationsitem {
    iso_3166_1?: string;
    iso_639_1?: string;
    name?: string;
    english_name?: string;
    data?: export interface Data {
      biography?: string;
      name?: string;
    };
  }[];
}

export interface Reviewdetailsresponse200 {
  id?: string;
  author?: string;
  author_details?: export interface AuthorDetails {
    name?: string;
    username?: string;
    avatar_path?: string;
    rating?: number;
  };
  content?: string;
  created_at?: string;
  iso_639_1?: string;
  media_id?: number;
  media_title?: string;
  media_type?: string;
  updated_at?: string;
  url?: string;
}

export interface Searchcollectionresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    id?: number;
    name?: string;
    original_language?: string;
    original_name?: string;
    overview?: string;
    poster_path?: string;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Searchcompanyresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    id?: number;
    logo_path?: string;
    name?: string;
    origin_country?: string;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Searchkeywordresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    id?: number;
    name?: string;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Searchmovieresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    release_date?: string;
    title?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Searchmultiresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    id?: number;
    title?: string;
    original_language?: string;
    original_title?: string;
    overview?: string;
    poster_path?: string;
    media_type?: string;
    genre_ids?: number[];
    popularity?: number;
    release_date?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Searchpersonresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    known_for?: export interface KnownForitem {
      adult?: boolean;
      backdrop_path?: string;
      id?: number;
      title?: string;
      original_language?: string;
      original_title?: string;
      overview?: string;
      poster_path?: string;
      media_type?: string;
      genre_ids?: number[];
      popularity?: number;
      release_date?: string;
      video?: boolean;
      vote_average?: number;
      vote_count?: number;
    }[];
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Searchtvresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    first_air_date?: string;
    name?: string;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Trendingallresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    id?: number;
    title?: string;
    original_language?: string;
    original_title?: string;
    overview?: string;
    poster_path?: string;
    media_type?: string;
    genre_ids?: number[];
    popularity?: number;
    release_date?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Trendingmoviesresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    id?: number;
    title?: string;
    original_language?: string;
    original_title?: string;
    overview?: string;
    poster_path?: string;
    media_type?: string;
    genre_ids?: number[];
    popularity?: number;
    release_date?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Trendingpeopleresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    id?: number;
    name?: string;
    original_name?: string;
    media_type?: string;
    popularity?: number;
    gender?: number;
    known_for_department?: string;
    profile_path?: string;
    known_for?: export interface KnownForitem {
      adult?: boolean;
      backdrop_path?: string;
      id?: number;
      title?: string;
      original_language?: string;
      original_title?: string;
      overview?: string;
      poster_path?: string;
      media_type?: string;
      genre_ids?: number[];
      popularity?: number;
      release_date?: string;
      video?: boolean;
      vote_average?: number;
      vote_count?: number;
    }[];
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Trendingtvresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    id?: number;
    name?: string;
    original_language?: string;
    original_name?: string;
    overview?: string;
    poster_path?: string;
    media_type?: string;
    genre_ids?: number[];
    popularity?: number;
    first_air_date?: string;
    vote_average?: number;
    vote_count?: number;
    origin_country?: string[];
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Tvseriesairingtodaylistresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    backdrop_path?: string;
    first_air_date?: string;
    genre_ids?: number[];
    id?: number;
    name?: string;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Tvseriesontheairlistresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    backdrop_path?: string;
    first_air_date?: string;
    genre_ids?: number[];
    id?: number;
    name?: string;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Tvseriespopularlistresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    backdrop_path?: string;
    first_air_date?: string;
    genre_ids?: number[];
    id?: number;
    name?: string;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Tvseriestopratedlistresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    backdrop_path?: string;
    first_air_date?: string;
    genre_ids?: number[];
    id?: number;
    name?: string;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Tvseriesdetailsresponse200 {
  adult?: boolean;
  backdrop_path?: string;
  created_by?: export interface CreatedByitem {
    id?: number;
    credit_id?: string;
    name?: string;
    gender?: number;
    profile_path?: string;
  }[];
  episode_run_time?: number[];
  first_air_date?: string;
  genres?: export interface Genresitem {
    id?: number;
    name?: string;
  }[];
  homepage?: string;
  id?: number;
  in_production?: boolean;
  languages?: string[];
  last_air_date?: string;
  last_episode_to_air?: export interface LastEpisodeToAir {
    id?: number;
    name?: string;
    overview?: string;
    vote_average?: number;
    vote_count?: number;
    air_date?: string;
    episode_number?: number;
    production_code?: string;
    runtime?: number;
    season_number?: number;
    show_id?: number;
    still_path?: string;
  };
  name?: string;
  next_episode_to_air?: any;
  networks?: export interface Networksitem {
    id?: number;
    logo_path?: string;
    name?: string;
    origin_country?: string;
  }[];
  number_of_episodes?: number;
  number_of_seasons?: number;
  origin_country?: string[];
  original_language?: string;
  original_name?: string;
  overview?: string;
  popularity?: number;
  poster_path?: string;
  production_companies?: export interface ProductionCompaniesitem {
    id?: number;
    logo_path?: string;
    name?: string;
    origin_country?: string;
  }[];
  production_countries?: export interface ProductionCountriesitem {
    iso_3166_1?: string;
    name?: string;
  }[];
  seasons?: export interface Seasonsitem {
    air_date?: string;
    episode_count?: number;
    id?: number;
    name?: string;
    overview?: string;
    poster_path?: string;
    season_number?: number;
    vote_average?: number;
  }[];
  spoken_languages?: export interface SpokenLanguagesitem {
    english_name?: string;
    iso_639_1?: string;
    name?: string;
  }[];
  status?: string;
  tagline?: string;
  type?: string;
  vote_average?: number;
  vote_count?: number;
}

export interface Tvseriesaccountstatesresponse200 {
  id?: number;
  favorite?: boolean;
  rated?: export interface Rated {
    value?: number;
  };
  watchlist?: boolean;
}

export interface Tvseriesaggregatecreditsresponse200 {
  cast?: export interface Castitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    roles?: export interface Rolesitem {
      credit_id?: string;
      character?: string;
      episode_count?: number;
    }[];
    total_episode_count?: number;
    order?: number;
  }[];
  crew?: export interface Crewitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    jobs?: export interface Jobsitem {
      credit_id?: string;
      job?: string;
      episode_count?: number;
    }[];
    department?: string;
    total_episode_count?: number;
  }[];
  id?: number;
}

export interface Tvseriesalternativetitlesresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    iso_3166_1?: string;
    title?: string;
    type?: string;
  }[];
}

export interface Tvserieschangesresponse200 {
  changes?: export interface Changesitem {
    key?: string;
    items?: export interface Itemsitem {
      id?: string;
      action?: string;
      time?: string;
      iso_639_1?: string;
      iso_3166_1?: string;
      value?: export interface Value {
        poster?: export interface Poster {
          file_path?: string;
          iso_639_1?: string;
        };
      };
      original_value?: export interface OriginalValue {
        poster?: export interface Poster {
          file_path?: string;
          iso_639_1?: string;
        };
      };
    }[];
  }[];
}

export interface Tvseriescontentratingsresponse200 {
  results?: export interface Resultsitem {
    descriptors?: any[];
    iso_3166_1?: string;
    rating?: string;
  }[];
  id?: number;
}

export interface Tvseriescreditsresponse200 {
  cast?: export interface Castitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    character?: string;
    credit_id?: string;
    order?: number;
  }[];
  crew?: export interface Crewitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    credit_id?: string;
    department?: string;
    job?: string;
  }[];
  id?: number;
}

export interface Tvseriesepisodegroupsresponse200 {
  results?: export interface Resultsitem {
    description?: string;
    episode_count?: number;
    group_count?: number;
    id?: string;
    name?: string;
    network?: export interface Network {
      id?: number;
      logo_path?: string;
      name?: string;
      origin_country?: string;
    };
    type?: number;
  }[];
  id?: number;
}

export interface Tvseriesexternalidsresponse200 {
  id?: number;
  imdb_id?: string;
  freebase_mid?: string;
  freebase_id?: string;
  tvdb_id?: number;
  tvrage_id?: number;
  wikidata_id?: string;
  facebook_id?: string;
  instagram_id?: string;
  twitter_id?: string;
}

export interface Tvseriesimagesresponse200 {
  backdrops?: export interface Backdropsitem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: any;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
  id?: number;
  logos?: export interface Logositem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: string;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
  posters?: export interface Postersitem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: string;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
}

export interface Tvserieskeywordsresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    name?: string;
    id?: number;
  }[];
}

export interface Tvserieslatestidresponse200 {
  adult?: boolean;
  backdrop_path?: any;
  created_by?: any[];
  episode_run_time?: any[];
  first_air_date?: string;
  genres?: any[];
  homepage?: string;
  id?: number;
  in_production?: boolean;
  languages?: any[];
  last_air_date?: string;
  last_episode_to_air?: export interface LastEpisodeToAir {
    id?: number;
    name?: string;
    overview?: string;
    vote_average?: number;
    vote_count?: number;
    air_date?: string;
    episode_number?: number;
    production_code?: string;
    runtime?: any;
    season_number?: number;
    show_id?: number;
    still_path?: any;
  };
  name?: string;
  next_episode_to_air?: any;
  networks?: any[];
  number_of_episodes?: number;
  number_of_seasons?: number;
  origin_country?: string[];
  original_language?: string;
  original_name?: string;
  overview?: string;
  popularity?: number;
  poster_path?: any;
  production_companies?: any[];
  production_countries?: any[];
  seasons?: export interface Seasonsitem {
    air_date?: any;
    episode_count?: number;
    id?: number;
    name?: string;
    overview?: string;
    poster_path?: any;
    season_number?: number;
  }[];
  spoken_languages?: any[];
  status?: string;
  tagline?: string;
  type?: string;
  vote_average?: number;
  vote_count?: number;
}

export interface Listscopyresponse200 {
  id?: number;
  page?: number;
  results?: export interface Resultsitem {
    description?: string;
    favorite_count?: number;
    id?: number;
    item_count?: number;
    iso_639_1?: string;
    iso_3166_1?: string;
    name?: string;
    poster_path?: any;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Tvseriesrecommendationsresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    id?: number;
    name?: string;
    original_language?: string;
    original_name?: string;
    overview?: string;
    poster_path?: string;
    media_type?: string;
    genre_ids?: number[];
    popularity?: number;
    first_air_date?: string;
    vote_average?: number;
    vote_count?: number;
    origin_country?: string[];
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Tvseriesreviewsresponse200 {
  id?: number;
  page?: number;
  results?: export interface Resultsitem {
    author?: string;
    author_details?: export interface AuthorDetails {
      name?: string;
      username?: string;
      avatar_path?: string;
      rating?: number;
    };
    content?: string;
    created_at?: string;
    id?: string;
    updated_at?: string;
    url?: string;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Tvseriesscreenedtheatricallyresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    id?: number;
    episode_number?: number;
    season_number?: number;
  }[];
}

export interface Tvseriessimilarresponse200 {
  page?: number;
  results?: export interface Resultsitem {
    adult?: boolean;
    backdrop_path?: string;
    genre_ids?: number[];
    id?: number;
    origin_country?: string[];
    original_language?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path?: string;
    first_air_date?: string;
    name?: string;
    vote_average?: number;
    vote_count?: number;
  }[];
  total_pages?: number;
  total_results?: number;
}

export interface Tvseriestranslationsresponse200 {
  id?: number;
  translations?: export interface Translationsitem {
    iso_3166_1?: string;
    iso_639_1?: string;
    name?: string;
    english_name?: string;
    data?: export interface Data {
      name?: string;
      overview?: string;
      homepage?: string;
      tagline?: string;
    };
  }[];
}

export interface Tvseriesvideosresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    iso_639_1?: string;
    iso_3166_1?: string;
    name?: string;
    key?: string;
    site?: string;
    size?: number;
    type?: string;
    official?: boolean;
    published_at?: string;
    id?: string;
  }[];
}

export interface Tvserieswatchprovidersresponse200 {
  id?: number;
  results?: export interface Results {
    AE?: export interface Ae {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AR?: export interface Ar {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AT?: export interface At {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AU?: export interface Au {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BA?: export interface Ba {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BB?: export interface Bb {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BE?: export interface Be {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BG?: export interface Bg {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BO?: export interface Bo {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BR?: export interface Br {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BS?: export interface Bs {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CA?: export interface Ca {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CH?: export interface Ch {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CI?: export interface Ci {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CL?: export interface Cl {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CO?: export interface Co {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CR?: export interface Cr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CZ?: export interface Cz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DE?: export interface De {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DK?: export interface Dk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DO?: export interface Do {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DZ?: export interface Dz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    EC?: export interface Ec {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    EG?: export interface Eg {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ES?: export interface Es {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    FI?: export interface Fi {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    FR?: export interface Fr {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GB?: export interface Gb {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GF?: export interface Gf {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GH?: export interface Gh {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GQ?: export interface Gq {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GT?: export interface Gt {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HK?: export interface Hk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HN?: export interface Hn {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HR?: export interface Hr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HU?: export interface Hu {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ID?: export interface Id {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IE?: export interface Ie {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IL?: export interface Il {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IQ?: export interface Iq {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IT?: export interface It {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    JM?: export interface Jm {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    JP?: export interface Jp {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    KE?: export interface Ke {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    KR?: export interface Kr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    LB?: export interface Lb {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    LT?: export interface Lt {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    LY?: export interface Ly {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MD?: export interface Md {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MK?: export interface Mk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MU?: export interface Mu {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MX?: export interface Mx {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MY?: export interface My {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MZ?: export interface Mz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NE?: export interface Ne {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NG?: export interface Ng {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NL?: export interface Nl {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NO?: export interface No {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NZ?: export interface Nz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PA?: export interface Pa {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PE?: export interface Pe {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PH?: export interface Ph {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PL?: export interface Pl {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PS?: export interface Ps {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PT?: export interface Pt {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PY?: export interface Py {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    RO?: export interface Ro {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    RS?: export interface Rs {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    RU?: export interface Ru {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      ads?: export interface Adsitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SA?: export interface Sa {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SC?: export interface Sc {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SE?: export interface Se {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SG?: export interface Sg {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SI?: export interface Si {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SK?: export interface Sk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SN?: export interface Sn {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SV?: export interface Sv {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TH?: export interface Th {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TR?: export interface Tr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TT?: export interface Tt {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TW?: export interface Tw {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TZ?: export interface Tz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    UG?: export interface Ug {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    US?: export interface Us {
      link?: string;
      free?: export interface Freeitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    UY?: export interface Uy {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    VE?: export interface Ve {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ZA?: export interface Za {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ZM?: export interface Zm {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
  };
}

export interface Tvseriesaddratingresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Tvseriesdeleteratingresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Tvseasondetailsresponse200 {
  _id?: string;
  air_date?: string;
  episodes?: export interface Episodesitem {
    air_date?: string;
    episode_number?: number;
    episode_type?: string;
    id?: number;
    name?: string;
    overview?: string;
    production_code?: string;
    runtime?: number;
    season_number?: number;
    show_id?: number;
    still_path?: string;
    vote_average?: number;
    vote_count?: number;
    crew?: export interface Crewitem {
      department?: string;
      job?: string;
      credit_id?: string;
      adult?: boolean;
      gender?: number;
      id?: number;
      known_for_department?: string;
      name?: string;
      original_name?: string;
      popularity?: number;
      profile_path?: string;
    }[];
    guest_stars?: export interface GuestStarsitem {
      character?: string;
      credit_id?: string;
      order?: number;
      adult?: boolean;
      gender?: number;
      id?: number;
      known_for_department?: string;
      name?: string;
      original_name?: string;
      popularity?: number;
      profile_path?: string;
    }[];
  }[];
  name?: string;
  networks?: export interface Networksitem {
    id?: number;
    logo_path?: string;
    name?: string;
    origin_country?: string;
  }[];
  overview?: string;
  id?: number;
  poster_path?: string;
  season_number?: number;
  vote_average?: number;
}

export interface Tvseasonaccountstatesresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    id?: number;
    episode_number?: number;
    rated?: export interface Rated {
      value?: number;
    };
  }[];
}

export interface Tvseasonaggregatecreditsresponse200 {
  cast?: export interface Castitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    roles?: export interface Rolesitem {
      credit_id?: string;
      character?: string;
      episode_count?: number;
    }[];
    total_episode_count?: number;
    order?: number;
  }[];
  crew?: export interface Crewitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: any;
    jobs?: export interface Jobsitem {
      credit_id?: string;
      job?: string;
      episode_count?: number;
    }[];
    department?: string;
    total_episode_count?: number;
  }[];
  id?: number;
}

export interface Tvseasonchangesbyidresponse200 {
  changes?: export interface Changesitem {
    key?: string;
    items?: export interface Itemsitem {
      id?: string;
      action?: string;
      time?: string;
      value?: export interface Value {
        episode_id?: number;
        episode_number?: number;
      };
    }[];
  }[];
}

export interface Tvseasoncreditsresponse200 {
  cast?: export interface Castitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    character?: string;
    credit_id?: string;
    order?: number;
  }[];
  crew?: export interface Crewitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: any;
    credit_id?: string;
    department?: string;
    job?: string;
  }[];
  id?: number;
}

export interface Tvseasonexternalidsresponse200 {
  id?: number;
  freebase_mid?: string;
  freebase_id?: string;
  tvdb_id?: number;
  tvrage_id?: any;
  wikidata_id?: string;
}

export interface Tvseasonimagesresponse200 {
  id?: number;
  posters?: export interface Postersitem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: string;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
}

export interface Tvseasontranslationsresponse200 {
  id?: number;
  translations?: export interface Translationsitem {
    iso_3166_1?: string;
    iso_639_1?: string;
    name?: string;
    english_name?: string;
    data?: export interface Data {
      name?: string;
      overview?: string;
    };
  }[];
}

export interface Tvseasonvideosresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    iso_639_1?: string;
    iso_3166_1?: string;
    name?: string;
    key?: string;
    site?: string;
    size?: number;
    type?: string;
    official?: boolean;
    published_at?: string;
    id?: string;
  }[];
}

export interface Tvseasonwatchprovidersresponse200 {
  id?: number;
  results?: export interface Results {
    AD?: export interface Ad {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AE?: export interface Ae {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AG?: export interface Ag {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AR?: export interface Ar {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AT?: export interface At {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    AU?: export interface Au {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BA?: export interface Ba {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BB?: export interface Bb {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BE?: export interface Be {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BG?: export interface Bg {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BH?: export interface Bh {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BO?: export interface Bo {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BR?: export interface Br {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BS?: export interface Bs {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    BZ?: export interface Bz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CA?: export interface Ca {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CH?: export interface Ch {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CI?: export interface Ci {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CL?: export interface Cl {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CM?: export interface Cm {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CO?: export interface Co {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CR?: export interface Cr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    CZ?: export interface Cz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DE?: export interface De {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DK?: export interface Dk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    DO?: export interface Do {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    EC?: export interface Ec {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    EG?: export interface Eg {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ES?: export interface Es {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    FI?: export interface Fi {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    FR?: export interface Fr {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GB?: export interface Gb {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GG?: export interface Gg {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GQ?: export interface Gq {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GT?: export interface Gt {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    GY?: export interface Gy {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HK?: export interface Hk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HN?: export interface Hn {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HR?: export interface Hr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    HU?: export interface Hu {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ID?: export interface Id {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IE?: export interface Ie {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IN?: export interface In {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IQ?: export interface Iq {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    IT?: export interface It {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    JM?: export interface Jm {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    JO?: export interface Jo {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    JP?: export interface Jp {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      rent?: export interface Rentitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    KE?: export interface Ke {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    LB?: export interface Lb {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    LC?: export interface Lc {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MC?: export interface Mc {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MD?: export interface Md {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ME?: export interface Me {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MG?: export interface Mg {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MK?: export interface Mk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ML?: export interface Ml {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MU?: export interface Mu {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MX?: export interface Mx {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MY?: export interface My {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    MZ?: export interface Mz {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NE?: export interface Ne {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NG?: export interface Ng {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NI?: export interface Ni {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NL?: export interface Nl {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NO?: export interface No {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    NZ?: export interface Nz {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    OM?: export interface Om {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PA?: export interface Pa {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PE?: export interface Pe {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PH?: export interface Ph {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PL?: export interface Pl {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PT?: export interface Pt {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    PY?: export interface Py {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    QA?: export interface Qa {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    RO?: export interface Ro {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    RS?: export interface Rs {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    RU?: export interface Ru {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SA?: export interface Sa {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SC?: export interface Sc {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SE?: export interface Se {
      link?: string;
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SG?: export interface Sg {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SI?: export interface Si {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SK?: export interface Sk {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SN?: export interface Sn {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    SV?: export interface Sv {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TC?: export interface Tc {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TD?: export interface Td {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TH?: export interface Th {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TR?: export interface Tr {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TT?: export interface Tt {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    TW?: export interface Tw {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    US?: export interface Us {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
      buy?: export interface Buyitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    UY?: export interface Uy {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    VE?: export interface Ve {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ZA?: export interface Za {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ZM?: export interface Zm {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
    ZW?: export interface Zw {
      link?: string;
      flatrate?: export interface Flatrateitem {
        logo_path?: string;
        provider_id?: number;
        provider_name?: string;
        display_priority?: number;
      }[];
    };
  };
}

export interface Tvepisodedetailsresponse200 {
  air_date?: string;
  crew?: export interface Crewitem {
    department?: string;
    job?: string;
    credit_id?: string;
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
  }[];
  episode_number?: number;
  guest_stars?: export interface GuestStarsitem {
    character?: string;
    credit_id?: string;
    order?: number;
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
  }[];
  name?: string;
  overview?: string;
  id?: number;
  production_code?: string;
  runtime?: number;
  season_number?: number;
  still_path?: string;
  vote_average?: number;
  vote_count?: number;
}

export interface Tvepisodeaccountstatesresponse200 {
  id?: number;
  favorite?: boolean;
  rated?: export interface Rated {
    value?: number;
  };
  watchlist?: boolean;
}

export interface Tvepisodechangesbyidresponse200 {
  changes?: export interface Changesitem {
    key?: string;
    items?: export interface Itemsitem {
      id?: string;
      action?: string;
      time?: string;
      value?: string;
    }[];
  }[];
}

export interface Tvepisodecreditsresponse200 {
  cast?: export interface Castitem {
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
    character?: string;
    credit_id?: string;
    order?: number;
  }[];
  crew?: export interface Crewitem {
    department?: string;
    job?: string;
    credit_id?: string;
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
  }[];
  guest_stars?: export interface GuestStarsitem {
    character?: string;
    credit_id?: string;
    order?: number;
    adult?: boolean;
    gender?: number;
    id?: number;
    known_for_department?: string;
    name?: string;
    original_name?: string;
    popularity?: number;
    profile_path?: string;
  }[];
  id?: number;
}

export interface Tvepisodeexternalidsresponse200 {
  id?: number;
  imdb_id?: string;
  freebase_mid?: string;
  freebase_id?: string;
  tvdb_id?: number;
  tvrage_id?: number;
  wikidata_id?: string;
}

export interface Tvepisodeimagesresponse200 {
  id?: number;
  stills?: export interface Stillsitem {
    aspect_ratio?: number;
    height?: number;
    iso_639_1?: any;
    file_path?: string;
    vote_average?: number;
    vote_count?: number;
    width?: number;
  }[];
}

export interface Tvepisodetranslationsresponse200 {
  id?: number;
  translations?: export interface Translationsitem {
    iso_3166_1?: string;
    iso_639_1?: string;
    name?: string;
    english_name?: string;
    data?: export interface Data {
      name?: string;
      overview?: string;
    };
  }[];
}

export interface Tvepisodevideosresponse200 {
  id?: number;
  results?: export interface Resultsitem {
    iso_639_1?: string;
    iso_3166_1?: string;
    name?: string;
    key?: string;
    site?: string;
    size?: number;
    type?: string;
    official?: boolean;
    published_at?: string;
    id?: string;
  }[];
}

export interface Tvepisodeaddratingresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Tvepisodedeleteratingresponse200 {
  status_code?: number;
  status_message?: string;
}

export interface Tvepisodegroupdetailsresponse200 {
  description?: string;
  episode_count?: number;
  group_count?: number;
  groups?: export interface Groupsitem {
    id?: string;
    name?: string;
    order?: number;
    episodes?: export interface Episodesitem {
      air_date?: string;
      episode_number?: number;
      id?: number;
      name?: string;
      overview?: string;
      production_code?: string;
      runtime?: any;
      season_number?: number;
      show_id?: number;
      still_path?: string;
      vote_average?: number;
      vote_count?: number;
      order?: number;
    }[];
    locked?: boolean;
  }[];
  id?: string;
  name?: string;
  network?: export interface Network {
    id?: number;
    logo_path?: string;
    name?: string;
    origin_country?: string;
  };
  type?: number;
}

export interface Watchprovidersavailableregionsresponse200 {
  results?: export interface Resultsitem {
    iso_3166_1?: string;
    english_name?: string;
    native_name?: string;
  }[];
}

export interface Watchprovidersmovielistresponse200 {
  results?: export interface Resultsitem {
    display_priorities?: export interface DisplayPriorities {
      CA?: number;
      AE?: number;
      AR?: number;
      AT?: number;
      AU?: number;
      BE?: number;
      BO?: number;
      BR?: number;
      BG?: number;
      CH?: number;
      CL?: number;
      CO?: number;
      CR?: number;
      CZ?: number;
      DE?: number;
      DK?: number;
      EC?: number;
      EE?: number;
      EG?: number;
      ES?: number;
      FI?: number;
      FR?: number;
      GB?: number;
      GR?: number;
      GT?: number;
      HK?: number;
      HN?: number;
      HU?: number;
      ID?: number;
      IE?: number;
      IN?: number;
      IT?: number;
      JP?: number;
      LT?: number;
      LV?: number;
      MX?: number;
      MY?: number;
      NL?: number;
      NO?: number;
      NZ?: number;
      PE?: number;
      PH?: number;
      PL?: number;
      PT?: number;
      PY?: number;
      RU?: number;
      SA?: number;
      SE?: number;
      SG?: number;
      SK?: number;
      TH?: number;
      TR?: number;
      TW?: number;
      US?: number;
      VE?: number;
      ZA?: number;
      SI?: number;
      CV?: number;
      GH?: number;
      MU?: number;
      MZ?: number;
      UG?: number;
      IL?: number;
    };
    display_priority?: number;
    logo_path?: string;
    provider_name?: string;
    provider_id?: number;
  }[];
}

export interface Watchprovidertvlistresponse200 {
  results?: export interface Resultsitem {
    display_priorities?: export interface DisplayPriorities {
      CA?: number;
      AE?: number;
      AR?: number;
      AT?: number;
      AU?: number;
      BE?: number;
      BO?: number;
      BR?: number;
      BG?: number;
      CH?: number;
      CL?: number;
      CO?: number;
      CR?: number;
      CZ?: number;
      DE?: number;
      DK?: number;
      EC?: number;
      EE?: number;
      EG?: number;
      ES?: number;
      FI?: number;
      FR?: number;
      GB?: number;
      GR?: number;
      GT?: number;
      HK?: number;
      HN?: number;
      HU?: number;
      ID?: number;
      IE?: number;
      IN?: number;
      IT?: number;
      JP?: number;
      LT?: number;
      LV?: number;
      MX?: number;
      MY?: number;
      NL?: number;
      NO?: number;
      NZ?: number;
      PE?: number;
      PH?: number;
      PL?: number;
      PT?: number;
      PY?: number;
      RU?: number;
      SA?: number;
      SE?: number;
      SG?: number;
      SK?: number;
      TH?: number;
      TR?: number;
      TW?: number;
      US?: number;
      VE?: number;
      ZA?: number;
      SI?: number;
      CV?: number;
      GH?: number;
      MU?: number;
      MZ?: number;
      UG?: number;
      IL?: number;
    };
    display_priority?: number;
    logo_path?: string;
    provider_name?: string;
    provider_id?: number;
  }[];
}

// Utility Types
export type APIResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  status_code?: number;
  status_message?: string;
};

export type PaginatedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type SortBy = 'created_at.asc' | 'created_at.desc' | 'popularity.asc' | 'popularity.desc' | 'vote_average.asc' | 'vote_average.desc';

export type MediaType = 'movie' | 'tv' | 'person';
