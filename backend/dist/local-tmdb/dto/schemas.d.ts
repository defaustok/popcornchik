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
    avatar?: {
        gravatar?: {
            hash?: string;
        };
        tmdb?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    certifications?: {
        AU?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        BG?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        BR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        CA?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        'CA-QC'?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        DE?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        DK?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        ES?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        FI?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        FR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        GB?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        HU?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        IN?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        IT?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        LT?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        MY?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        NL?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        NO?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        NZ?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        PH?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        PT?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        RU?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        SE?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        US?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        KR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        SK?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        TH?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        MX?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        ID?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        TR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        AR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        GR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        TW?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        ZA?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        SG?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        IE?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        PR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        JP?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        VI?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        CH?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        IL?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        HK?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        MO?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        LV?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        LU?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
    };
}
export interface Certificationstvlistresponse200 {
    certifications?: {
        AU?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        BR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        CA?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        'CA-QC'?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        DE?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        ES?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        FR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        GB?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        HU?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        KR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        LT?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        NL?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        PH?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        PT?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        RU?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        SK?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        TH?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        US?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        IT?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        FI?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        MY?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        NZ?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        NO?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        BG?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        MX?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        IN?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        DK?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        SE?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        ID?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        TR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        AR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        PL?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        MA?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        GR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        IL?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        TW?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        ZA?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        SG?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        PR?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
        VI?: {
            certification?: string;
            meaning?: string;
            order?: number;
        }[];
    };
}
export interface Changesmovielistresponse200 {
    results?: {
        id?: number;
        adult?: boolean;
    }[];
    page?: number;
    total_pages?: number;
    total_results?: number;
}
export interface Changespeoplelistresponse200 {
    results?: {
        id?: number;
        adult?: boolean;
    }[];
    page?: number;
    total_pages?: number;
    total_results?: number;
}
export interface Changestvlistresponse200 {
    results?: {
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
    parts?: {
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
    backdrops?: {
        aspect_ratio?: number;
        height?: number;
        iso_639_1?: any;
        file_path?: string;
        vote_average?: number;
        vote_count?: number;
        width?: number;
    }[];
    posters?: {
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
    translations?: {
        iso_3166_1?: string;
        iso_639_1?: string;
        name?: string;
        english_name?: string;
        data?: {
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
    results?: {
        name?: string;
        type?: string;
    }[];
}
export interface Companyimagesresponse200 {
    id?: number;
    logos?: {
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
    images?: {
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
}
export type Configurationcountriesresponse200 = Configurationcountriesresponse200item[];
export interface Configurationjobsresponse200item {
    department?: string;
    jobs?: string[];
}
export type Configurationjobsresponse200 = Configurationjobsresponse200item[];
export interface Configurationlanguagesresponse200item {
    iso_639_1?: string;
    english_name?: string;
    name?: string;
}
export type Configurationlanguagesresponse200 = Configurationlanguagesresponse200item[];
export type Configurationprimarytranslationsresponse200 = string[];
export interface Configurationtimezonesresponse200item {
    iso_3166_1?: string;
    zones?: string[];
}
export type Configurationtimezonesresponse200 = Configurationtimezonesresponse200item[];
export interface Creditdetailsresponse200 {
    credit_type?: string;
    department?: string;
    job?: string;
    media?: {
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
        seasons?: {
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
    person?: {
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
    results?: {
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
    results?: {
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
    movie_results?: {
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
    genres?: {
        id?: number;
        name?: string;
    }[];
}
export interface Genretvlistresponse200 {
    genres?: {
        id?: number;
        name?: string;
    }[];
}
export interface Guestsessionratedmoviesresponse200 {
    page?: number;
    results?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    items?: {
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
    dates?: {
        maximum?: string;
        minimum?: string;
    };
    page?: number;
    results?: {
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
    results?: {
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
    results?: {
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
    dates?: {
        maximum?: string;
        minimum?: string;
    };
    page?: number;
    results?: {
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
    genres?: {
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
    production_companies?: {
        id?: number;
        logo_path?: string;
        name?: string;
        origin_country?: string;
    }[];
    production_countries?: {
        iso_3166_1?: string;
        name?: string;
    }[];
    release_date?: string;
    revenue?: number;
    runtime?: number;
    spoken_languages?: {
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
    rated?: {
        value?: number;
    };
    watchlist?: boolean;
}
export interface Moviealternativetitlesresponse200 {
    id?: number;
    titles?: {
        iso_3166_1?: string;
        title?: string;
        type?: string;
    }[];
}
export interface Moviechangesresponse200 {
    changes?: {
        key?: string;
        items?: {
            id?: string;
            action?: string;
            time?: string;
            iso_639_1?: string;
            iso_3166_1?: string;
            value?: {
                poster?: {
                    file_path?: string;
                };
            };
        }[];
    }[];
}
export interface Moviecreditsresponse200 {
    id?: number;
    cast?: {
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
    crew?: {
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
    backdrops?: {
        aspect_ratio?: number;
        height?: number;
        iso_639_1?: any;
        file_path?: string;
        vote_average?: number;
        vote_count?: number;
        width?: number;
    }[];
    id?: number;
    logos?: {
        aspect_ratio?: number;
        height?: number;
        iso_639_1?: string;
        file_path?: string;
        vote_average?: number;
        vote_count?: number;
        width?: number;
    }[];
    posters?: {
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
    keywords?: {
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
    results?: {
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
    results?: {
        iso_3166_1?: string;
        release_dates?: {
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
    results?: {
        author?: string;
        author_details?: {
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
    results?: {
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
    translations?: {
        iso_3166_1?: string;
        iso_639_1?: string;
        name?: string;
        english_name?: string;
        data?: {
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
    results?: {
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
    results?: {
        AE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AL?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AR?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BA?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BB?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BE?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BG?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BH?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BS?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CA?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CL?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CO?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CV?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DK?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        EC?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        EE?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        EG?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ES?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            ads?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        FI?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        FJ?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        FR?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GB?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GF?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GI?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HN?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HR?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            ads?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ID?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IE?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IL?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IN?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IQ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IS?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IT?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        JM?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        JO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        JP?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        KR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        KW?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        LB?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        LI?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        LT?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        LV?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MD?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MU?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MX?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MZ?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NL?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NO?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        OM?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PE?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PL?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PS?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PT?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        QA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        RO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        RS?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        RU?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SE?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SI?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SK?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SM?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SV?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TR?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TW?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        UG?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        US?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        UY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        VE?: {
            link?: string;
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        YE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ZA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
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
    results?: {
        name?: string;
        type?: string;
    }[];
}
export interface Alternativenamescopyresponse200 {
    id?: number;
    logos?: {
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
    results?: {
        adult?: boolean;
        gender?: number;
        id?: number;
        known_for?: {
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
    changes?: {
        key?: string;
        items?: {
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
    cast?: {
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
    crew?: {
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
    profiles?: {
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
    cast?: {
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
    crew?: {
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
    cast?: {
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
    crew?: {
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
    results?: {
        aspect_ratio?: number;
        file_path?: string;
        height?: number;
        id?: string;
        iso_639_1?: string;
        vote_average?: number;
        vote_count?: number;
        width?: number;
        image_type?: string;
        media?: {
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
    translations?: {
        iso_3166_1?: string;
        iso_639_1?: string;
        name?: string;
        english_name?: string;
        data?: {
            biography?: string;
            name?: string;
        };
    }[];
}
export interface Reviewdetailsresponse200 {
    id?: string;
    author?: string;
    author_details?: {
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
    results?: {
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
    results?: {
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
    results?: {
        id?: number;
        name?: string;
    }[];
    total_pages?: number;
    total_results?: number;
}
export interface Searchmovieresponse200 {
    page?: number;
    results?: {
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
    results?: {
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
    results?: {
        adult?: boolean;
        gender?: number;
        id?: number;
        known_for_department?: string;
        name?: string;
        original_name?: string;
        popularity?: number;
        profile_path?: string;
        known_for?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    results?: {
        adult?: boolean;
        id?: number;
        name?: string;
        original_name?: string;
        media_type?: string;
        popularity?: number;
        gender?: number;
        known_for_department?: string;
        profile_path?: string;
        known_for?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    results?: {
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
    created_by?: {
        id?: number;
        credit_id?: string;
        name?: string;
        gender?: number;
        profile_path?: string;
    }[];
    episode_run_time?: number[];
    first_air_date?: string;
    genres?: {
        id?: number;
        name?: string;
    }[];
    homepage?: string;
    id?: number;
    in_production?: boolean;
    languages?: string[];
    last_air_date?: string;
    last_episode_to_air?: {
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
    networks?: {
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
    production_companies?: {
        id?: number;
        logo_path?: string;
        name?: string;
        origin_country?: string;
    }[];
    production_countries?: {
        iso_3166_1?: string;
        name?: string;
    }[];
    seasons?: {
        air_date?: string;
        episode_count?: number;
        id?: number;
        name?: string;
        overview?: string;
        poster_path?: string;
        season_number?: number;
        vote_average?: number;
    }[];
    spoken_languages?: {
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
    rated?: {
        value?: number;
    };
    watchlist?: boolean;
}
export interface Tvseriesaggregatecreditsresponse200 {
    cast?: {
        adult?: boolean;
        gender?: number;
        id?: number;
        known_for_department?: string;
        name?: string;
        original_name?: string;
        popularity?: number;
        profile_path?: string;
        roles?: {
            credit_id?: string;
            character?: string;
            episode_count?: number;
        }[];
        total_episode_count?: number;
        order?: number;
    }[];
    crew?: {
        adult?: boolean;
        gender?: number;
        id?: number;
        known_for_department?: string;
        name?: string;
        original_name?: string;
        popularity?: number;
        profile_path?: string;
        jobs?: {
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
    results?: {
        iso_3166_1?: string;
        title?: string;
        type?: string;
    }[];
}
export interface Tvserieschangesresponse200 {
    changes?: {
        key?: string;
        items?: {
            id?: string;
            action?: string;
            time?: string;
            iso_639_1?: string;
            iso_3166_1?: string;
            value?: {
                poster?: {
                    file_path?: string;
                    iso_639_1?: string;
                };
            };
            original_value?: {
                poster?: {
                    file_path?: string;
                    iso_639_1?: string;
                };
            };
        }[];
    }[];
}
export interface Tvseriescontentratingsresponse200 {
    results?: {
        descriptors?: any[];
        iso_3166_1?: string;
        rating?: string;
    }[];
    id?: number;
}
export interface Tvseriescreditsresponse200 {
    cast?: {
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
    crew?: {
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
    results?: {
        description?: string;
        episode_count?: number;
        group_count?: number;
        id?: string;
        name?: string;
        network?: {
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
    backdrops?: {
        aspect_ratio?: number;
        height?: number;
        iso_639_1?: any;
        file_path?: string;
        vote_average?: number;
        vote_count?: number;
        width?: number;
    }[];
    id?: number;
    logos?: {
        aspect_ratio?: number;
        height?: number;
        iso_639_1?: string;
        file_path?: string;
        vote_average?: number;
        vote_count?: number;
        width?: number;
    }[];
    posters?: {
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
    results?: {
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
    last_episode_to_air?: {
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
    seasons?: {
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
    results?: {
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
    results?: {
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
    results?: {
        author?: string;
        author_details?: {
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
    results?: {
        id?: number;
        episode_number?: number;
        season_number?: number;
    }[];
}
export interface Tvseriessimilarresponse200 {
    page?: number;
    results?: {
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
    translations?: {
        iso_3166_1?: string;
        iso_639_1?: string;
        name?: string;
        english_name?: string;
        data?: {
            name?: string;
            overview?: string;
            homepage?: string;
            tagline?: string;
        };
    }[];
}
export interface Tvseriesvideosresponse200 {
    id?: number;
    results?: {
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
    results?: {
        AE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AT?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BB?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BS?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CA?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CI?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CL?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DE?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        EC?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        EG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ES?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        FI?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        FR?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GB?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GF?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GQ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HN?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ID?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IL?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IQ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IT?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        JM?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        JP?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        KE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        KR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        LB?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        LT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        LY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MD?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MX?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NL?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PL?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PS?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        RO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        RS?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        RU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            ads?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SC?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SI?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SN?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SV?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TW?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        UG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        US?: {
            link?: string;
            free?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        UY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        VE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ZA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ZM?: {
            link?: string;
            flatrate?: {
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
    episodes?: {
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
        crew?: {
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
        guest_stars?: {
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
    networks?: {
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
    results?: {
        id?: number;
        episode_number?: number;
        rated?: {
            value?: number;
        };
    }[];
}
export interface Tvseasonaggregatecreditsresponse200 {
    cast?: {
        adult?: boolean;
        gender?: number;
        id?: number;
        known_for_department?: string;
        name?: string;
        original_name?: string;
        popularity?: number;
        profile_path?: string;
        roles?: {
            credit_id?: string;
            character?: string;
            episode_count?: number;
        }[];
        total_episode_count?: number;
        order?: number;
    }[];
    crew?: {
        adult?: boolean;
        gender?: number;
        id?: number;
        known_for_department?: string;
        name?: string;
        original_name?: string;
        popularity?: number;
        profile_path?: any;
        jobs?: {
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
    changes?: {
        key?: string;
        items?: {
            id?: string;
            action?: string;
            time?: string;
            value?: {
                episode_id?: number;
                episode_number?: number;
            };
        }[];
    }[];
}
export interface Tvseasoncreditsresponse200 {
    cast?: {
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
    crew?: {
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
    posters?: {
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
    translations?: {
        iso_3166_1?: string;
        iso_639_1?: string;
        name?: string;
        english_name?: string;
        data?: {
            name?: string;
            overview?: string;
        };
    }[];
}
export interface Tvseasonvideosresponse200 {
    id?: number;
    results?: {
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
    results?: {
        AD?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AT?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        AU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BB?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BE?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BS?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        BZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CH?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CI?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CL?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CM?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        CZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        DO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        EC?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        EG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ES?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        FI?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        FR?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GB?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GG?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GQ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        GY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HN?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        HU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ID?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IN?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IQ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        IT?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        JM?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        JO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        JP?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            rent?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        KE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        LB?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        LC?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MC?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MD?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ME?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ML?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MX?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        MZ?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NI?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NL?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        NZ?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        OM?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PL?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PT?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        PY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        QA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        RO?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        RS?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        RU?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SC?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SE?: {
            link?: string;
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SG?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SI?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SK?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SN?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        SV?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TC?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TD?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TH?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TR?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TT?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        TW?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        US?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
            buy?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        UY?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        VE?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ZA?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ZM?: {
            link?: string;
            flatrate?: {
                logo_path?: string;
                provider_id?: number;
                provider_name?: string;
                display_priority?: number;
            }[];
        };
        ZW?: {
            link?: string;
            flatrate?: {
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
    crew?: {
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
    guest_stars?: {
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
    rated?: {
        value?: number;
    };
    watchlist?: boolean;
}
export interface Tvepisodechangesbyidresponse200 {
    changes?: {
        key?: string;
        items?: {
            id?: string;
            action?: string;
            time?: string;
            value?: string;
        }[];
    }[];
}
export interface Tvepisodecreditsresponse200 {
    cast?: {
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
    crew?: {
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
    guest_stars?: {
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
    stills?: {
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
    translations?: {
        iso_3166_1?: string;
        iso_639_1?: string;
        name?: string;
        english_name?: string;
        data?: {
            name?: string;
            overview?: string;
        };
    }[];
}
export interface Tvepisodevideosresponse200 {
    id?: number;
    results?: {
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
    groups?: {
        id?: string;
        name?: string;
        order?: number;
        episodes?: {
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
    network?: {
        id?: number;
        logo_path?: string;
        name?: string;
        origin_country?: string;
    };
    type?: number;
}
export interface Watchprovidersavailableregionsresponse200 {
    results?: {
        iso_3166_1?: string;
        english_name?: string;
        native_name?: string;
    }[];
}
export interface Watchprovidersmovielistresponse200 {
    results?: {
        display_priorities?: {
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
    results?: {
        display_priorities?: {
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
export type TimeWindow = 'day' | 'week';
