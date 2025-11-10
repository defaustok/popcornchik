
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.UserScalarFieldEnum = {
  id: 'id',
  email: 'email',
  name: 'name',
  passwordHash: 'passwordHash',
  role: 'role',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.VideoScalarFieldEnum = {
  id: 'id',
  isPublic: 'isPublic',
  ownerId: 'ownerId',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  imdbId: 'imdbId',
  mediaType: 'mediaType',
  tmdbId: 'tmdbId',
  collectionId: 'collectionId',
  adult: 'adult',
  budget: 'budget',
  originalTitle: 'originalTitle',
  releaseDate: 'releaseDate',
  revenue: 'revenue',
  runtime: 'runtime',
  status: 'status',
  video: 'video',
  popularity: 'popularity',
  voteAverage: 'voteAverage',
  voteCount: 'voteCount'
};

exports.Prisma.TorrentScalarFieldEnum = {
  id: 'id',
  infoHash: 'infoHash',
  name: 'name',
  size: 'size',
  status: 'status',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  lastAccessedAt: 'lastAccessedAt'
};

exports.Prisma.TorrentFileScalarFieldEnum = {
  id: 'id',
  torrentId: 'torrentId',
  index: 'index',
  name: 'name',
  length: 'length',
  createdAt: 'createdAt'
};

exports.Prisma.VideoTorrentLinkScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  createdAt: 'createdAt',
  torrentId: 'torrentId'
};

exports.Prisma.GenreScalarFieldEnum = {
  id: 'id',
  tmdbId: 'tmdbId'
};

exports.Prisma.GenreTranslationScalarFieldEnum = {
  id: 'id',
  genreId: 'genreId',
  iso6391: 'iso6391',
  iso31661: 'iso31661',
  name: 'name',
  englishName: 'englishName'
};

exports.Prisma.VideoGenreScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  genreId: 'genreId'
};

exports.Prisma.PersonScalarFieldEnum = {
  id: 'id',
  tmdbId: 'tmdbId',
  profilePath: 'profilePath',
  popularity: 'popularity',
  birthday: 'birthday',
  deathday: 'deathday',
  imdbId: 'imdbId',
  birthplace: 'birthplace'
};

exports.Prisma.PersonTranslationScalarFieldEnum = {
  id: 'id',
  personId: 'personId',
  iso6391: 'iso6391',
  iso31661: 'iso31661',
  name: 'name',
  englishName: 'englishName',
  biography: 'biography',
  homepage: 'homepage'
};

exports.Prisma.VideoCastScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  personId: 'personId',
  character: 'character',
  order: 'order',
  castId: 'castId'
};

exports.Prisma.VideoCrewScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  personId: 'personId',
  job: 'job',
  department: 'department',
  creditId: 'creditId'
};

exports.Prisma.CompanyScalarFieldEnum = {
  id: 'id',
  name: 'name',
  logoPath: 'logoPath',
  originCountry: 'originCountry',
  tmdbId: 'tmdbId',
  imdbId: 'imdbId'
};

exports.Prisma.VideoCompanyScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  companyId: 'companyId'
};

exports.Prisma.CountryScalarFieldEnum = {
  id: 'id',
  name: 'name',
  iso3166: 'iso3166'
};

exports.Prisma.VideoCountryScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  countryId: 'countryId'
};

exports.Prisma.LanguageScalarFieldEnum = {
  id: 'id',
  name: 'name',
  iso639: 'iso639',
  englishName: 'englishName'
};

exports.Prisma.VideoLanguageScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  languageId: 'languageId'
};

exports.Prisma.VideoSeasonScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  seasonNumber: 'seasonNumber',
  name: 'name',
  overview: 'overview',
  posterPath: 'posterPath',
  airDate: 'airDate',
  episodeCount: 'episodeCount'
};

exports.Prisma.VideoEpisodeScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  seasonId: 'seasonId',
  episodeNumber: 'episodeNumber',
  name: 'name',
  overview: 'overview',
  stillPath: 'stillPath',
  airDate: 'airDate',
  runtime: 'runtime',
  voteAverage: 'voteAverage',
  voteCount: 'voteCount',
  iso6391: 'iso6391',
  iso31661: 'iso31661'
};

exports.Prisma.KeywordScalarFieldEnum = {
  id: 'id',
  name: 'name',
  tmdbId: 'tmdbId'
};

exports.Prisma.VideoKeywordScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  keywordId: 'keywordId'
};

exports.Prisma.VideoVideoScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  name: 'name',
  key: 'key',
  site: 'site',
  size: 'size',
  type: 'type',
  official: 'official',
  publishedAt: 'publishedAt',
  iso6391: 'iso6391',
  iso31661: 'iso31661'
};

exports.Prisma.ImageScalarFieldEnum = {
  id: 'id',
  filePath: 'filePath',
  height: 'height',
  width: 'width',
  aspectRatio: 'aspectRatio',
  voteAverage: 'voteAverage',
  voteCount: 'voteCount',
  language: 'language'
};

exports.Prisma.VideoImageScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  imageId: 'imageId',
  imageType: 'imageType'
};

exports.Prisma.ReviewScalarFieldEnum = {
  id: 'id',
  author: 'author',
  content: 'content',
  url: 'url',
  authorDetails: 'authorDetails',
  language: 'language',
  iso6391: 'iso6391',
  iso31661: 'iso31661',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.VideoReviewScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  reviewId: 'reviewId',
  rating: 'rating',
  summary: 'summary'
};

exports.Prisma.WatchProviderScalarFieldEnum = {
  id: 'id',
  name: 'name',
  logoPath: 'logoPath',
  providerId: 'providerId'
};

exports.Prisma.VideoWatchProviderScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  providerId: 'providerId',
  providerType: 'providerType',
  country: 'country'
};

exports.Prisma.VideoAlternativeTitleScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  title: 'title',
  language: 'language',
  type: 'type',
  iso3166: 'iso3166'
};

exports.Prisma.VideoReleaseDateScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  country: 'country',
  releaseDate: 'releaseDate',
  type: 'type',
  note: 'note'
};

exports.Prisma.TranslationScalarFieldEnum = {
  id: 'id',
  iso6391: 'iso6391',
  iso31661: 'iso31661',
  name: 'name',
  englishName: 'englishName',
  title: 'title',
  overview: 'overview',
  homepage: 'homepage',
  tagline: 'tagline',
  runtime: 'runtime',
  backdropPath: 'backdropPath',
  posterPath: 'posterPath'
};

exports.Prisma.VideoTranslationScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  translationId: 'translationId'
};

exports.Prisma.NetworkScalarFieldEnum = {
  id: 'id',
  tmdbId: 'tmdbId',
  name: 'name',
  logoPath: 'logoPath',
  originCountry: 'originCountry',
  headquarters: 'headquarters',
  homepage: 'homepage'
};

exports.Prisma.VideoNetworkScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  networkId: 'networkId'
};

exports.Prisma.NetworkTranslationScalarFieldEnum = {
  id: 'id',
  networkId: 'networkId',
  iso6391: 'iso6391',
  iso31661: 'iso31661',
  name: 'name',
  englishName: 'englishName',
  homepage: 'homepage'
};

exports.Prisma.CollectionScalarFieldEnum = {
  id: 'id',
  tmdbId: 'tmdbId',
  name: 'name',
  posterPath: 'posterPath',
  backdropPath: 'backdropPath',
  originalLanguage: 'originalLanguage',
  originalName: 'originalName',
  overview: 'overview'
};

exports.Prisma.VideoCollectionScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  collectionId: 'collectionId'
};

exports.Prisma.CollectionPartScalarFieldEnum = {
  id: 'id',
  collectionId: 'collectionId',
  videoId: 'videoId',
  orderIndex: 'orderIndex'
};

exports.Prisma.CollectionTranslationScalarFieldEnum = {
  id: 'id',
  collectionId: 'collectionId',
  iso6391: 'iso6391',
  iso31661: 'iso31661',
  name: 'name',
  englishName: 'englishName',
  overview: 'overview',
  homepage: 'homepage',
  posterPath: 'posterPath',
  backdropPath: 'backdropPath'
};

exports.Prisma.ListScalarFieldEnum = {
  id: 'id',
  tmdbId: 'tmdbId',
  name: 'name',
  description: 'description',
  listType: 'listType',
  itemCount: 'itemCount',
  favoriteCount: 'favoriteCount',
  posterPath: 'posterPath',
  iso6391: 'iso6391',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ListTranslationScalarFieldEnum = {
  id: 'id',
  listId: 'listId',
  iso6391: 'iso6391',
  iso31661: 'iso31661',
  name: 'name',
  englishName: 'englishName',
  description: 'description'
};

exports.Prisma.VideoListScalarFieldEnum = {
  id: 'id',
  videoId: 'videoId',
  listId: 'listId'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullableJsonNullValueInput = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};


exports.Prisma.ModelName = {
  User: 'User',
  Video: 'Video',
  Torrent: 'Torrent',
  TorrentFile: 'TorrentFile',
  VideoTorrentLink: 'VideoTorrentLink',
  Genre: 'Genre',
  GenreTranslation: 'GenreTranslation',
  VideoGenre: 'VideoGenre',
  Person: 'Person',
  PersonTranslation: 'PersonTranslation',
  VideoCast: 'VideoCast',
  VideoCrew: 'VideoCrew',
  Company: 'Company',
  VideoCompany: 'VideoCompany',
  Country: 'Country',
  VideoCountry: 'VideoCountry',
  Language: 'Language',
  VideoLanguage: 'VideoLanguage',
  VideoSeason: 'VideoSeason',
  VideoEpisode: 'VideoEpisode',
  Keyword: 'Keyword',
  VideoKeyword: 'VideoKeyword',
  VideoVideo: 'VideoVideo',
  Image: 'Image',
  VideoImage: 'VideoImage',
  Review: 'Review',
  VideoReview: 'VideoReview',
  WatchProvider: 'WatchProvider',
  VideoWatchProvider: 'VideoWatchProvider',
  VideoAlternativeTitle: 'VideoAlternativeTitle',
  VideoReleaseDate: 'VideoReleaseDate',
  Translation: 'Translation',
  VideoTranslation: 'VideoTranslation',
  Network: 'Network',
  VideoNetwork: 'VideoNetwork',
  NetworkTranslation: 'NetworkTranslation',
  Collection: 'Collection',
  VideoCollection: 'VideoCollection',
  CollectionPart: 'CollectionPart',
  CollectionTranslation: 'CollectionTranslation',
  List: 'List',
  ListTranslation: 'ListTranslation',
  VideoList: 'VideoList'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
