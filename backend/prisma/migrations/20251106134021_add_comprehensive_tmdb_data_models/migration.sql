-- AlterTable
ALTER TABLE "Video" ADD COLUMN     "backdropPath" TEXT,
ADD COLUMN     "budget" BIGINT,
ADD COLUMN     "firstAirDate" TEXT,
ADD COLUMN     "genres" JSONB,
ADD COLUMN     "homepage" TEXT,
ADD COLUMN     "inProduction" BOOLEAN,
ADD COLUMN     "lastAirDate" TEXT,
ADD COLUMN     "mediaType" TEXT,
ADD COLUMN     "numberOfEpisodes" INTEGER,
ADD COLUMN     "numberOfSeasons" INTEGER,
ADD COLUMN     "originalLanguage" TEXT,
ADD COLUMN     "originalTitle" TEXT,
ADD COLUMN     "popularity" DOUBLE PRECISION,
ADD COLUMN     "posterPath" TEXT,
ADD COLUMN     "productionCountries" JSONB,
ADD COLUMN     "releaseDate" TEXT,
ADD COLUMN     "revenue" BIGINT,
ADD COLUMN     "runtime" INTEGER,
ADD COLUMN     "spokenLanguages" JSONB,
ADD COLUMN     "status" TEXT,
ADD COLUMN     "tagline" TEXT,
ADD COLUMN     "tmdbId" INTEGER,
ADD COLUMN     "voteAverage" DOUBLE PRECISION,
ADD COLUMN     "voteCount" INTEGER;

-- CreateTable
CREATE TABLE "Person" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "originalName" TEXT,
    "profilePath" TEXT,
    "adult" BOOLEAN NOT NULL DEFAULT false,
    "gender" INTEGER,
    "knownForDepartment" TEXT,
    "popularity" DOUBLE PRECISION,
    "birthday" TEXT,
    "deathday" TEXT,
    "placeOfBirth" TEXT,
    "biography" TEXT,
    "imdbId" TEXT,
    "homepage" TEXT,
    "alsoKnownAs" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Person_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Genre" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Genre_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoGenre" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "genreId" INTEGER NOT NULL,

    CONSTRAINT "VideoGenre_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductionCompany" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "logoPath" TEXT,
    "originCountry" TEXT,

    CONSTRAINT "ProductionCompany_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoProductionCompany" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "productionCompanyId" INTEGER NOT NULL,

    CONSTRAINT "VideoProductionCompany_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductionCountry" (
    "id" SERIAL NOT NULL,
    "iso3166_1" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "ProductionCountry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoProductionCountry" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "productionCountryId" INTEGER NOT NULL,

    CONSTRAINT "VideoProductionCountry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpokenLanguage" (
    "id" SERIAL NOT NULL,
    "iso639_1" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "englishName" TEXT NOT NULL,

    CONSTRAINT "SpokenLanguage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoSpokenLanguage" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "spokenLanguageId" INTEGER NOT NULL,

    CONSTRAINT "VideoSpokenLanguage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Network" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "logoPath" TEXT,
    "originCountry" TEXT,

    CONSTRAINT "Network_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoNetwork" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "networkId" INTEGER NOT NULL,

    CONSTRAINT "VideoNetwork_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Season" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "videoId" INTEGER NOT NULL,
    "airDate" TEXT,
    "episodeCount" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "overview" TEXT,
    "posterPath" TEXT,
    "seasonNumber" INTEGER NOT NULL,
    "voteAverage" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Season_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoCredit" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "personId" INTEGER NOT NULL,
    "creditType" TEXT NOT NULL,
    "department" TEXT,
    "job" TEXT,
    "character" TEXT,
    "order" INTEGER,
    "castId" INTEGER,
    "creditId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VideoCredit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBData" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "languages" TEXT[],
    "hasCompleteData" BOOLEAN NOT NULL DEFAULT false,
    "lastUpdated" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBPerson" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "originalName" TEXT,
    "profilePath" TEXT,
    "adult" BOOLEAN NOT NULL DEFAULT false,
    "gender" INTEGER,
    "knownForDepartment" TEXT,
    "popularity" DOUBLE PRECISION,
    "birthday" TEXT,
    "deathday" TEXT,
    "placeOfBirth" TEXT,
    "biography" JSONB,
    "imdbId" TEXT,
    "homepage" TEXT,
    "alsoKnownAs" TEXT[],
    "images" JSONB,
    "externalIds" JSONB,
    "lastUpdated" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBPerson_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBImage" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "imageType" TEXT NOT NULL,
    "aspectRatio" DOUBLE PRECISION,
    "height" INTEGER,
    "width" INTEGER,
    "voteAverage" DOUBLE PRECISION,
    "voteCount" INTEGER,
    "language" TEXT,
    "country" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBImage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBKeyword" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBKeyword_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBContentKeyword" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "keywordId" INTEGER NOT NULL,

    CONSTRAINT "TMDBContentKeyword_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBVideo" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "videoId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "site" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "official" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TIMESTAMP(3) NOT NULL,
    "language" TEXT,
    "country" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBVideo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBVideoCredit" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "personId" INTEGER NOT NULL,
    "creditType" TEXT NOT NULL,
    "department" TEXT,
    "job" TEXT,
    "character" TEXT,
    "order" INTEGER,
    "castId" INTEGER,
    "creditId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBVideoCredit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBAlternativeTitle" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "iso3166_1" TEXT,
    "type" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBAlternativeTitle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBReleaseDate" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "iso3166_1" TEXT NOT NULL,
    "certification" TEXT NOT NULL,
    "releaseDate" TEXT NOT NULL,
    "type" INTEGER NOT NULL,
    "note" TEXT,
    "descriptors" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBReleaseDate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBReview" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "reviewId" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "publishedAt" TIMESTAMP(3),
    "rating" DOUBLE PRECISION,
    "avatarPath" TEXT,
    "username" TEXT,

    CONSTRAINT "TMDBReview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBWatchProvider" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "providerId" INTEGER NOT NULL,
    "providerName" TEXT NOT NULL,
    "logoPath" TEXT,
    "displayPriority" INTEGER NOT NULL,
    "country" TEXT NOT NULL,
    "providerType" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBWatchProvider_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TMDBTranslation" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" TEXT NOT NULL,
    "iso3166_1" TEXT NOT NULL,
    "iso639_1" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "englishName" TEXT NOT NULL,
    "title" TEXT,
    "overview" TEXT,
    "homepage" TEXT,
    "tagline" TEXT,
    "runtime" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TMDBTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Person_tmdbId_key" ON "Person"("tmdbId");

-- CreateIndex
CREATE INDEX "Person_name_idx" ON "Person"("name");

-- CreateIndex
CREATE INDEX "Person_popularity_idx" ON "Person"("popularity");

-- CreateIndex
CREATE UNIQUE INDEX "Genre_tmdbId_key" ON "Genre"("tmdbId");

-- CreateIndex
CREATE INDEX "Genre_name_idx" ON "Genre"("name");

-- CreateIndex
CREATE INDEX "VideoGenre_videoId_idx" ON "VideoGenre"("videoId");

-- CreateIndex
CREATE INDEX "VideoGenre_genreId_idx" ON "VideoGenre"("genreId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoGenre_videoId_genreId_key" ON "VideoGenre"("videoId", "genreId");

-- CreateIndex
CREATE UNIQUE INDEX "ProductionCompany_tmdbId_key" ON "ProductionCompany"("tmdbId");

-- CreateIndex
CREATE INDEX "ProductionCompany_name_idx" ON "ProductionCompany"("name");

-- CreateIndex
CREATE INDEX "VideoProductionCompany_videoId_idx" ON "VideoProductionCompany"("videoId");

-- CreateIndex
CREATE INDEX "VideoProductionCompany_productionCompanyId_idx" ON "VideoProductionCompany"("productionCompanyId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoProductionCompany_videoId_productionCompanyId_key" ON "VideoProductionCompany"("videoId", "productionCompanyId");

-- CreateIndex
CREATE UNIQUE INDEX "ProductionCountry_iso3166_1_key" ON "ProductionCountry"("iso3166_1");

-- CreateIndex
CREATE INDEX "ProductionCountry_name_idx" ON "ProductionCountry"("name");

-- CreateIndex
CREATE INDEX "VideoProductionCountry_videoId_idx" ON "VideoProductionCountry"("videoId");

-- CreateIndex
CREATE INDEX "VideoProductionCountry_productionCountryId_idx" ON "VideoProductionCountry"("productionCountryId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoProductionCountry_videoId_productionCountryId_key" ON "VideoProductionCountry"("videoId", "productionCountryId");

-- CreateIndex
CREATE UNIQUE INDEX "SpokenLanguage_iso639_1_key" ON "SpokenLanguage"("iso639_1");

-- CreateIndex
CREATE INDEX "SpokenLanguage_name_idx" ON "SpokenLanguage"("name");

-- CreateIndex
CREATE INDEX "VideoSpokenLanguage_videoId_idx" ON "VideoSpokenLanguage"("videoId");

-- CreateIndex
CREATE INDEX "VideoSpokenLanguage_spokenLanguageId_idx" ON "VideoSpokenLanguage"("spokenLanguageId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoSpokenLanguage_videoId_spokenLanguageId_key" ON "VideoSpokenLanguage"("videoId", "spokenLanguageId");

-- CreateIndex
CREATE UNIQUE INDEX "Network_tmdbId_key" ON "Network"("tmdbId");

-- CreateIndex
CREATE INDEX "Network_name_idx" ON "Network"("name");

-- CreateIndex
CREATE INDEX "VideoNetwork_videoId_idx" ON "VideoNetwork"("videoId");

-- CreateIndex
CREATE INDEX "VideoNetwork_networkId_idx" ON "VideoNetwork"("networkId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoNetwork_videoId_networkId_key" ON "VideoNetwork"("videoId", "networkId");

-- CreateIndex
CREATE UNIQUE INDEX "Season_tmdbId_key" ON "Season"("tmdbId");

-- CreateIndex
CREATE INDEX "Season_videoId_idx" ON "Season"("videoId");

-- CreateIndex
CREATE INDEX "Season_seasonNumber_idx" ON "Season"("seasonNumber");

-- CreateIndex
CREATE INDEX "VideoCredit_videoId_idx" ON "VideoCredit"("videoId");

-- CreateIndex
CREATE INDEX "VideoCredit_personId_idx" ON "VideoCredit"("personId");

-- CreateIndex
CREATE INDEX "VideoCredit_creditType_idx" ON "VideoCredit"("creditType");

-- CreateIndex
CREATE UNIQUE INDEX "VideoCredit_videoId_personId_creditType_department_job_char_key" ON "VideoCredit"("videoId", "personId", "creditType", "department", "job", "character");

-- CreateIndex
CREATE INDEX "TMDBData_tmdbId_idx" ON "TMDBData"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBData_mediaType_idx" ON "TMDBData"("mediaType");

-- CreateIndex
CREATE INDEX "TMDBData_hasCompleteData_idx" ON "TMDBData"("hasCompleteData");

-- CreateIndex
CREATE INDEX "TMDBData_lastUpdated_idx" ON "TMDBData"("lastUpdated");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBData_tmdbId_mediaType_key" ON "TMDBData"("tmdbId", "mediaType");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBPerson_tmdbId_key" ON "TMDBPerson"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBPerson_name_idx" ON "TMDBPerson"("name");

-- CreateIndex
CREATE INDEX "TMDBPerson_popularity_idx" ON "TMDBPerson"("popularity");

-- CreateIndex
CREATE INDEX "TMDBPerson_lastUpdated_idx" ON "TMDBPerson"("lastUpdated");

-- CreateIndex
CREATE INDEX "TMDBImage_tmdbId_idx" ON "TMDBImage"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBImage_mediaType_idx" ON "TMDBImage"("mediaType");

-- CreateIndex
CREATE INDEX "TMDBImage_imageType_idx" ON "TMDBImage"("imageType");

-- CreateIndex
CREATE INDEX "TMDBImage_filePath_idx" ON "TMDBImage"("filePath");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBImage_tmdbId_filePath_key" ON "TMDBImage"("tmdbId", "filePath");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBKeyword_tmdbId_key" ON "TMDBKeyword"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBKeyword_name_idx" ON "TMDBKeyword"("name");

-- CreateIndex
CREATE INDEX "TMDBContentKeyword_tmdbId_idx" ON "TMDBContentKeyword"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBContentKeyword_mediaType_idx" ON "TMDBContentKeyword"("mediaType");

-- CreateIndex
CREATE INDEX "TMDBContentKeyword_keywordId_idx" ON "TMDBContentKeyword"("keywordId");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBContentKeyword_tmdbId_keywordId_key" ON "TMDBContentKeyword"("tmdbId", "keywordId");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBVideo_videoId_key" ON "TMDBVideo"("videoId");

-- CreateIndex
CREATE INDEX "TMDBVideo_tmdbId_idx" ON "TMDBVideo"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBVideo_mediaType_idx" ON "TMDBVideo"("mediaType");

-- CreateIndex
CREATE INDEX "TMDBVideo_type_idx" ON "TMDBVideo"("type");

-- CreateIndex
CREATE INDEX "TMDBVideo_site_idx" ON "TMDBVideo"("site");

-- CreateIndex
CREATE INDEX "TMDBVideoCredit_tmdbId_idx" ON "TMDBVideoCredit"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBVideoCredit_personId_idx" ON "TMDBVideoCredit"("personId");

-- CreateIndex
CREATE INDEX "TMDBVideoCredit_creditType_idx" ON "TMDBVideoCredit"("creditType");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBVideoCredit_tmdbId_personId_creditType_department_job_c_key" ON "TMDBVideoCredit"("tmdbId", "personId", "creditType", "department", "job", "character");

-- CreateIndex
CREATE INDEX "TMDBAlternativeTitle_tmdbId_idx" ON "TMDBAlternativeTitle"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBAlternativeTitle_mediaType_idx" ON "TMDBAlternativeTitle"("mediaType");

-- CreateIndex
CREATE INDEX "TMDBAlternativeTitle_iso3166_1_idx" ON "TMDBAlternativeTitle"("iso3166_1");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBAlternativeTitle_tmdbId_title_iso3166_1_key" ON "TMDBAlternativeTitle"("tmdbId", "title", "iso3166_1");

-- CreateIndex
CREATE INDEX "TMDBReleaseDate_tmdbId_idx" ON "TMDBReleaseDate"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBReleaseDate_mediaType_idx" ON "TMDBReleaseDate"("mediaType");

-- CreateIndex
CREATE INDEX "TMDBReleaseDate_iso3166_1_idx" ON "TMDBReleaseDate"("iso3166_1");

-- CreateIndex
CREATE INDEX "TMDBReleaseDate_certification_idx" ON "TMDBReleaseDate"("certification");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBReleaseDate_tmdbId_iso3166_1_certification_releaseDate_key" ON "TMDBReleaseDate"("tmdbId", "iso3166_1", "certification", "releaseDate");

-- CreateIndex
CREATE INDEX "TMDBReview_tmdbId_idx" ON "TMDBReview"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBReview_mediaType_idx" ON "TMDBReview"("mediaType");

-- CreateIndex
CREATE INDEX "TMDBReview_author_idx" ON "TMDBReview"("author");

-- CreateIndex
CREATE INDEX "TMDBReview_publishedAt_idx" ON "TMDBReview"("publishedAt");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBReview_tmdbId_reviewId_key" ON "TMDBReview"("tmdbId", "reviewId");

-- CreateIndex
CREATE INDEX "TMDBWatchProvider_tmdbId_idx" ON "TMDBWatchProvider"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBWatchProvider_mediaType_idx" ON "TMDBWatchProvider"("mediaType");

-- CreateIndex
CREATE INDEX "TMDBWatchProvider_country_idx" ON "TMDBWatchProvider"("country");

-- CreateIndex
CREATE INDEX "TMDBWatchProvider_providerType_idx" ON "TMDBWatchProvider"("providerType");

-- CreateIndex
CREATE INDEX "TMDBWatchProvider_providerName_idx" ON "TMDBWatchProvider"("providerName");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBWatchProvider_tmdbId_providerId_country_providerType_key" ON "TMDBWatchProvider"("tmdbId", "providerId", "country", "providerType");

-- CreateIndex
CREATE INDEX "TMDBTranslation_tmdbId_idx" ON "TMDBTranslation"("tmdbId");

-- CreateIndex
CREATE INDEX "TMDBTranslation_mediaType_idx" ON "TMDBTranslation"("mediaType");

-- CreateIndex
CREATE INDEX "TMDBTranslation_iso639_1_idx" ON "TMDBTranslation"("iso639_1");

-- CreateIndex
CREATE INDEX "TMDBTranslation_iso3166_1_idx" ON "TMDBTranslation"("iso3166_1");

-- CreateIndex
CREATE UNIQUE INDEX "TMDBTranslation_tmdbId_iso3166_1_iso639_1_key" ON "TMDBTranslation"("tmdbId", "iso3166_1", "iso639_1");

-- AddForeignKey
ALTER TABLE "VideoGenre" ADD CONSTRAINT "VideoGenre_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoGenre" ADD CONSTRAINT "VideoGenre_genreId_fkey" FOREIGN KEY ("genreId") REFERENCES "Genre"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoProductionCompany" ADD CONSTRAINT "VideoProductionCompany_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoProductionCompany" ADD CONSTRAINT "VideoProductionCompany_productionCompanyId_fkey" FOREIGN KEY ("productionCompanyId") REFERENCES "ProductionCompany"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoProductionCountry" ADD CONSTRAINT "VideoProductionCountry_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoProductionCountry" ADD CONSTRAINT "VideoProductionCountry_productionCountryId_fkey" FOREIGN KEY ("productionCountryId") REFERENCES "ProductionCountry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoSpokenLanguage" ADD CONSTRAINT "VideoSpokenLanguage_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoSpokenLanguage" ADD CONSTRAINT "VideoSpokenLanguage_spokenLanguageId_fkey" FOREIGN KEY ("spokenLanguageId") REFERENCES "SpokenLanguage"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoNetwork" ADD CONSTRAINT "VideoNetwork_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoNetwork" ADD CONSTRAINT "VideoNetwork_networkId_fkey" FOREIGN KEY ("networkId") REFERENCES "Network"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Season" ADD CONSTRAINT "Season_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCredit" ADD CONSTRAINT "VideoCredit_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCredit" ADD CONSTRAINT "VideoCredit_personId_fkey" FOREIGN KEY ("personId") REFERENCES "Person"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TMDBContentKeyword" ADD CONSTRAINT "TMDBContentKeyword_keywordId_fkey" FOREIGN KEY ("keywordId") REFERENCES "TMDBKeyword"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TMDBVideoCredit" ADD CONSTRAINT "TMDBVideoCredit_personId_fkey" FOREIGN KEY ("personId") REFERENCES "TMDBPerson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
