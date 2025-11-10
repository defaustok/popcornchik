import { LocalTmdbGenreService } from '../services/local-tmdb-genre.service';
export declare class LocalTmdbGenresController {
    private readonly genreService;
    constructor(genreService: LocalTmdbGenreService);
    getMovieGenres(language?: string): Promise<{
        genres: {
            id: number;
            name: string;
        }[];
    }>;
    getTvGenres(language?: string): Promise<{
        genres: {
            id: number;
            name: string;
        }[];
    }>;
}
