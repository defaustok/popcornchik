"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tmdb = exports.getTmdbClient = void 0;
const moviedb_promise_1 = require("moviedb-promise");
let tmdbClient = null;
const getTmdbClient = () => {
    if (!tmdbClient) {
        const apiKey = process.env.TMDB_API_KEY;
        if (!apiKey) {
            throw new Error('TMDB_API_KEY is not configured');
        }
        tmdbClient = new moviedb_promise_1.MovieDb(apiKey);
    }
    return tmdbClient;
};
exports.getTmdbClient = getTmdbClient;
exports.tmdb = (0, exports.getTmdbClient)();
//# sourceMappingURL=tmdb-client.js.map