/*
  Warnings:

  - You are about to alter the column `name` on the `Genre` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(200)`.
  - You are about to drop the column `adult` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `alsoKnownAs` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `gender` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `homepage` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `knownForDepartment` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `originalName` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `placeOfBirth` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Person` table. All the data in the column will be lost.
  - You are about to alter the column `profilePath` on the `Person` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(500)`.
  - You are about to alter the column `popularity` on the `Person` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Real`.
  - You are about to alter the column `birthday` on the `Person` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(20)`.
  - You are about to alter the column `deathday` on the `Person` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(20)`.
  - You are about to alter the column `title` on the `Video` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(500)`.
  - You are about to alter the column `mediaType` on the `Video` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(10)`.
  - You are about to drop the column `audioBitrate` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `audioChannels` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `audioCodec` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `audioTracks` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `bitrate` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `downvotes` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `duration` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `format` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `frameRate` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `infoHash` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `label` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `languages` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `magnetUri` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `pixelFormat` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `quality` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `resolution` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `sampleRate` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `size` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `subtitleTracks` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `subtitles` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `upvotes` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `videoBitrate` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the column `videoCodec` on the `VideoTorrentLink` table. All the data in the column will be lost.
  - You are about to drop the `ProductionCompany` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProductionCountry` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Season` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SpokenLanguage` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBAlternativeTitle` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBContentKeyword` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBData` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBImage` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBKeyword` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBPerson` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBReleaseDate` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBReview` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBTranslation` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBVideo` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBVideoCredit` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TMDBWatchProvider` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `VideoCredit` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `VideoProductionCompany` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `VideoProductionCountry` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `VideoSpokenLanguage` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[name]` on the table `Genre` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[imdbId]` on the table `Person` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[tmdbId]` on the table `Video` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[videoId,torrentId]` on the table `VideoTorrentLink` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `torrentId` to the `VideoTorrentLink` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Season" DROP CONSTRAINT "Season_videoId_fkey";

-- DropForeignKey
ALTER TABLE "TMDBContentKeyword" DROP CONSTRAINT "TMDBContentKeyword_keywordId_fkey";

-- DropForeignKey
ALTER TABLE "TMDBVideoCredit" DROP CONSTRAINT "TMDBVideoCredit_personId_fkey";

-- DropForeignKey
ALTER TABLE "Video" DROP CONSTRAINT "Video_tmdbId_mediaType_fkey";

-- DropForeignKey
ALTER TABLE "VideoCredit" DROP CONSTRAINT "VideoCredit_personId_fkey";

-- DropForeignKey
ALTER TABLE "VideoCredit" DROP CONSTRAINT "VideoCredit_videoId_fkey";

-- DropForeignKey
ALTER TABLE "VideoProductionCompany" DROP CONSTRAINT "VideoProductionCompany_productionCompanyId_fkey";

-- DropForeignKey
ALTER TABLE "VideoProductionCompany" DROP CONSTRAINT "VideoProductionCompany_videoId_fkey";

-- DropForeignKey
ALTER TABLE "VideoProductionCountry" DROP CONSTRAINT "VideoProductionCountry_productionCountryId_fkey";

-- DropForeignKey
ALTER TABLE "VideoProductionCountry" DROP CONSTRAINT "VideoProductionCountry_videoId_fkey";

-- DropForeignKey
ALTER TABLE "VideoSpokenLanguage" DROP CONSTRAINT "VideoSpokenLanguage_spokenLanguageId_fkey";

-- DropForeignKey
ALTER TABLE "VideoSpokenLanguage" DROP CONSTRAINT "VideoSpokenLanguage_videoId_fkey";

-- DropIndex
DROP INDEX "VideoGenre_genreId_idx";

-- DropIndex
DROP INDEX "VideoGenre_videoId_idx";

-- DropIndex
DROP INDEX "VideoTorrentLink_infoHash_idx";

-- DropIndex
DROP INDEX "VideoTorrentLink_videoId_magnetUri_key";

-- AlterTable
ALTER TABLE "Collection" ADD COLUMN     "originalLanguage" TEXT,
ADD COLUMN     "originalName" TEXT,
ADD COLUMN     "overview" TEXT;

-- AlterTable
ALTER TABLE "Genre" ALTER COLUMN "tmdbId" DROP NOT NULL,
ALTER COLUMN "name" SET DATA TYPE VARCHAR(200);

-- AlterTable
ALTER TABLE "Network" ADD COLUMN     "headquarters" TEXT,
ADD COLUMN     "homepage" TEXT;

-- AlterTable
ALTER TABLE "Person" DROP COLUMN "adult",
DROP COLUMN "alsoKnownAs",
DROP COLUMN "createdAt",
DROP COLUMN "gender",
DROP COLUMN "homepage",
DROP COLUMN "knownForDepartment",
DROP COLUMN "originalName",
DROP COLUMN "placeOfBirth",
DROP COLUMN "updatedAt",
ADD COLUMN     "birthplace" VARCHAR(200),
ALTER COLUMN "tmdbId" DROP NOT NULL,
ALTER COLUMN "profilePath" SET DATA TYPE VARCHAR(500),
ALTER COLUMN "popularity" SET DATA TYPE REAL,
ALTER COLUMN "birthday" SET DATA TYPE VARCHAR(20),
ALTER COLUMN "deathday" SET DATA TYPE VARCHAR(20);

-- AlterTable
ALTER TABLE "Video" ADD COLUMN     "adult" BOOLEAN DEFAULT false,
ADD COLUMN     "backdropPath" VARCHAR(500),
ADD COLUMN     "budget" BIGINT,
ADD COLUMN     "originalTitle" VARCHAR(500),
ADD COLUMN     "overview" TEXT,
ADD COLUMN     "posterPath" VARCHAR(500),
ADD COLUMN     "releaseDate" VARCHAR(20),
ADD COLUMN     "revenue" BIGINT,
ADD COLUMN     "runtime" INTEGER,
ADD COLUMN     "status" VARCHAR(50),
ADD COLUMN     "tagline" VARCHAR(500),
ADD COLUMN     "video" BOOLEAN DEFAULT false,
ALTER COLUMN "title" DROP NOT NULL,
ALTER COLUMN "title" SET DATA TYPE VARCHAR(500),
ALTER COLUMN "imdbId" DROP NOT NULL,
ALTER COLUMN "mediaType" SET DATA TYPE VARCHAR(10);

-- AlterTable
ALTER TABLE "VideoTorrentLink" DROP COLUMN "audioBitrate",
DROP COLUMN "audioChannels",
DROP COLUMN "audioCodec",
DROP COLUMN "audioTracks",
DROP COLUMN "bitrate",
DROP COLUMN "downvotes",
DROP COLUMN "duration",
DROP COLUMN "format",
DROP COLUMN "frameRate",
DROP COLUMN "infoHash",
DROP COLUMN "label",
DROP COLUMN "languages",
DROP COLUMN "magnetUri",
DROP COLUMN "name",
DROP COLUMN "pixelFormat",
DROP COLUMN "quality",
DROP COLUMN "resolution",
DROP COLUMN "sampleRate",
DROP COLUMN "size",
DROP COLUMN "subtitleTracks",
DROP COLUMN "subtitles",
DROP COLUMN "updatedAt",
DROP COLUMN "upvotes",
DROP COLUMN "videoBitrate",
DROP COLUMN "videoCodec",
ADD COLUMN     "torrentId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "ProductionCompany";

-- DropTable
DROP TABLE "ProductionCountry";

-- DropTable
DROP TABLE "Season";

-- DropTable
DROP TABLE "SpokenLanguage";

-- DropTable
DROP TABLE "TMDBAlternativeTitle";

-- DropTable
DROP TABLE "TMDBContentKeyword";

-- DropTable
DROP TABLE "TMDBData";

-- DropTable
DROP TABLE "TMDBImage";

-- DropTable
DROP TABLE "TMDBKeyword";

-- DropTable
DROP TABLE "TMDBPerson";

-- DropTable
DROP TABLE "TMDBReleaseDate";

-- DropTable
DROP TABLE "TMDBReview";

-- DropTable
DROP TABLE "TMDBTranslation";

-- DropTable
DROP TABLE "TMDBVideo";

-- DropTable
DROP TABLE "TMDBVideoCredit";

-- DropTable
DROP TABLE "TMDBWatchProvider";

-- DropTable
DROP TABLE "VideoCredit";

-- DropTable
DROP TABLE "VideoProductionCompany";

-- DropTable
DROP TABLE "VideoProductionCountry";

-- DropTable
DROP TABLE "VideoSpokenLanguage";

-- CreateTable
CREATE TABLE "PersonTranslation" (
    "id" SERIAL NOT NULL,
    "personId" INTEGER NOT NULL,
    "iso6391" VARCHAR(10) NOT NULL,
    "iso31661" VARCHAR(10) NOT NULL,
    "name" VARCHAR(500),
    "englishName" VARCHAR(500),
    "biography" TEXT,
    "homepage" VARCHAR(500),

    CONSTRAINT "PersonTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoCast" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "personId" INTEGER NOT NULL,
    "character" VARCHAR(500),
    "order" INTEGER,
    "castId" INTEGER,

    CONSTRAINT "VideoCast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoCrew" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "personId" INTEGER NOT NULL,
    "job" VARCHAR(200),
    "department" VARCHAR(100),
    "creditId" VARCHAR(100),

    CONSTRAINT "VideoCrew_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Company" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(500) NOT NULL,
    "logoPath" VARCHAR(500),
    "originCountry" VARCHAR(10),
    "tmdbId" INTEGER,
    "imdbId" TEXT,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoCompany" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "companyId" INTEGER NOT NULL,

    CONSTRAINT "VideoCompany_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Country" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "iso3166" VARCHAR(10) NOT NULL,

    CONSTRAINT "Country_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoCountry" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "countryId" INTEGER NOT NULL,

    CONSTRAINT "VideoCountry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Language" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "iso639" VARCHAR(10) NOT NULL,
    "englishName" VARCHAR(200),

    CONSTRAINT "Language_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoLanguage" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "languageId" INTEGER NOT NULL,

    CONSTRAINT "VideoLanguage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoSeason" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "seasonNumber" INTEGER NOT NULL,
    "name" VARCHAR(500),
    "overview" TEXT,
    "posterPath" VARCHAR(500),
    "airDate" VARCHAR(20),
    "episodeCount" INTEGER,

    CONSTRAINT "VideoSeason_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoEpisode" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "seasonId" INTEGER NOT NULL,
    "episodeNumber" INTEGER NOT NULL,
    "name" VARCHAR(500),
    "overview" TEXT,
    "stillPath" VARCHAR(500),
    "airDate" VARCHAR(20),
    "runtime" INTEGER,
    "voteAverage" REAL,
    "voteCount" INTEGER,
    "iso6391" VARCHAR(10),
    "iso31661" VARCHAR(10),

    CONSTRAINT "VideoEpisode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Keyword" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "tmdbId" INTEGER,

    CONSTRAINT "Keyword_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoKeyword" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "keywordId" INTEGER NOT NULL,

    CONSTRAINT "VideoKeyword_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoVideo" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "name" VARCHAR(500),
    "key" VARCHAR(100) NOT NULL,
    "site" VARCHAR(50),
    "size" INTEGER,
    "type" VARCHAR(50),
    "official" BOOLEAN DEFAULT false,
    "publishedAt" VARCHAR(30),
    "iso6391" VARCHAR(10),
    "iso31661" VARCHAR(10),

    CONSTRAINT "VideoVideo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Image" (
    "id" SERIAL NOT NULL,
    "filePath" VARCHAR(500) NOT NULL,
    "height" INTEGER,
    "width" INTEGER,
    "aspectRatio" REAL,
    "voteAverage" DOUBLE PRECISION,
    "voteCount" INTEGER,
    "language" VARCHAR(10),

    CONSTRAINT "Image_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoImage" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "imageId" INTEGER NOT NULL,
    "imageType" TEXT NOT NULL,

    CONSTRAINT "VideoImage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Review" (
    "id" SERIAL NOT NULL,
    "author" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "url" TEXT,
    "authorDetails" JSONB,
    "language" TEXT,
    "iso6391" TEXT,
    "iso31661" TEXT,
    "createdAt" TEXT,
    "updatedAt" TEXT,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoReview" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "reviewId" INTEGER NOT NULL,
    "rating" REAL,
    "summary" VARCHAR(500),

    CONSTRAINT "VideoReview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WatchProvider" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "logoPath" TEXT,
    "providerId" INTEGER,

    CONSTRAINT "WatchProvider_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoWatchProvider" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "providerId" INTEGER NOT NULL,
    "providerType" TEXT NOT NULL,
    "country" TEXT NOT NULL,

    CONSTRAINT "VideoWatchProvider_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoAlternativeTitle" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "language" TEXT,
    "type" TEXT,
    "iso3166" TEXT,

    CONSTRAINT "VideoAlternativeTitle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoReleaseDate" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "country" TEXT NOT NULL,
    "releaseDate" TEXT NOT NULL,
    "type" INTEGER,
    "note" TEXT,

    CONSTRAINT "VideoReleaseDate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Translation" (
    "id" SERIAL NOT NULL,
    "iso6391" TEXT NOT NULL,
    "iso31661" TEXT NOT NULL,
    "name" TEXT,
    "englishName" TEXT,
    "title" TEXT,
    "overview" TEXT,
    "homepage" TEXT,
    "tagline" TEXT,
    "runtime" INTEGER,

    CONSTRAINT "Translation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoTranslation" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "translationId" INTEGER NOT NULL,

    CONSTRAINT "VideoTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NetworkTranslation" (
    "id" SERIAL NOT NULL,
    "networkId" INTEGER NOT NULL,
    "iso6391" TEXT NOT NULL,
    "iso31661" TEXT NOT NULL,
    "name" TEXT,
    "englishName" TEXT,
    "homepage" TEXT,

    CONSTRAINT "NetworkTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoCollection" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "collectionId" INTEGER NOT NULL,

    CONSTRAINT "VideoCollection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CollectionPart" (
    "id" SERIAL NOT NULL,
    "collectionId" INTEGER NOT NULL,
    "videoId" INTEGER NOT NULL,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CollectionPart_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CollectionTranslation" (
    "id" SERIAL NOT NULL,
    "collectionId" INTEGER NOT NULL,
    "iso6391" TEXT NOT NULL,
    "iso31661" TEXT NOT NULL,
    "name" TEXT,
    "englishName" TEXT,
    "overview" TEXT,
    "homepage" TEXT,

    CONSTRAINT "CollectionTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PersonTranslation_personId_idx" ON "PersonTranslation"("personId");

-- CreateIndex
CREATE INDEX "PersonTranslation_iso6391_idx" ON "PersonTranslation"("iso6391");

-- CreateIndex
CREATE INDEX "PersonTranslation_iso31661_idx" ON "PersonTranslation"("iso31661");

-- CreateIndex
CREATE UNIQUE INDEX "PersonTranslation_personId_iso6391_iso31661_key" ON "PersonTranslation"("personId", "iso6391", "iso31661");

-- CreateIndex
CREATE INDEX "VideoCast_videoId_personId_idx" ON "VideoCast"("videoId", "personId");

-- CreateIndex
CREATE INDEX "VideoCast_videoId_idx" ON "VideoCast"("videoId");

-- CreateIndex
CREATE INDEX "VideoCast_personId_idx" ON "VideoCast"("personId");

-- CreateIndex
CREATE INDEX "VideoCast_order_idx" ON "VideoCast"("order");

-- CreateIndex
CREATE UNIQUE INDEX "VideoCast_videoId_personId_character_key" ON "VideoCast"("videoId", "personId", "character");

-- CreateIndex
CREATE INDEX "VideoCrew_videoId_personId_idx" ON "VideoCrew"("videoId", "personId");

-- CreateIndex
CREATE INDEX "VideoCrew_videoId_idx" ON "VideoCrew"("videoId");

-- CreateIndex
CREATE INDEX "VideoCrew_personId_idx" ON "VideoCrew"("personId");

-- CreateIndex
CREATE INDEX "VideoCrew_department_idx" ON "VideoCrew"("department");

-- CreateIndex
CREATE UNIQUE INDEX "VideoCrew_videoId_personId_department_job_key" ON "VideoCrew"("videoId", "personId", "department", "job");

-- CreateIndex
CREATE UNIQUE INDEX "Company_tmdbId_key" ON "Company"("tmdbId");

-- CreateIndex
CREATE UNIQUE INDEX "Company_imdbId_key" ON "Company"("imdbId");

-- CreateIndex
CREATE INDEX "Company_name_idx" ON "Company"("name");

-- CreateIndex
CREATE INDEX "Company_tmdbId_idx" ON "Company"("tmdbId");

-- CreateIndex
CREATE INDEX "Company_imdbId_idx" ON "Company"("imdbId");

-- CreateIndex
CREATE INDEX "VideoCompany_videoId_companyId_idx" ON "VideoCompany"("videoId", "companyId");

-- CreateIndex
CREATE INDEX "VideoCompany_videoId_idx" ON "VideoCompany"("videoId");

-- CreateIndex
CREATE INDEX "VideoCompany_companyId_idx" ON "VideoCompany"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoCompany_videoId_companyId_key" ON "VideoCompany"("videoId", "companyId");

-- CreateIndex
CREATE UNIQUE INDEX "Country_name_key" ON "Country"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Country_iso3166_key" ON "Country"("iso3166");

-- CreateIndex
CREATE INDEX "Country_name_idx" ON "Country"("name");

-- CreateIndex
CREATE INDEX "Country_iso3166_idx" ON "Country"("iso3166");

-- CreateIndex
CREATE INDEX "VideoCountry_videoId_countryId_idx" ON "VideoCountry"("videoId", "countryId");

-- CreateIndex
CREATE INDEX "VideoCountry_videoId_idx" ON "VideoCountry"("videoId");

-- CreateIndex
CREATE INDEX "VideoCountry_countryId_idx" ON "VideoCountry"("countryId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoCountry_videoId_countryId_key" ON "VideoCountry"("videoId", "countryId");

-- CreateIndex
CREATE UNIQUE INDEX "Language_name_key" ON "Language"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Language_iso639_key" ON "Language"("iso639");

-- CreateIndex
CREATE INDEX "Language_name_idx" ON "Language"("name");

-- CreateIndex
CREATE INDEX "Language_iso639_idx" ON "Language"("iso639");

-- CreateIndex
CREATE INDEX "VideoLanguage_videoId_languageId_idx" ON "VideoLanguage"("videoId", "languageId");

-- CreateIndex
CREATE INDEX "VideoLanguage_videoId_idx" ON "VideoLanguage"("videoId");

-- CreateIndex
CREATE INDEX "VideoLanguage_languageId_idx" ON "VideoLanguage"("languageId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoLanguage_videoId_languageId_key" ON "VideoLanguage"("videoId", "languageId");

-- CreateIndex
CREATE INDEX "VideoSeason_videoId_seasonNumber_idx" ON "VideoSeason"("videoId", "seasonNumber");

-- CreateIndex
CREATE INDEX "VideoSeason_videoId_idx" ON "VideoSeason"("videoId");

-- CreateIndex
CREATE INDEX "VideoSeason_seasonNumber_idx" ON "VideoSeason"("seasonNumber");

-- CreateIndex
CREATE INDEX "VideoSeason_airDate_idx" ON "VideoSeason"("airDate");

-- CreateIndex
CREATE UNIQUE INDEX "VideoSeason_videoId_seasonNumber_key" ON "VideoSeason"("videoId", "seasonNumber");

-- CreateIndex
CREATE INDEX "VideoEpisode_videoId_seasonId_episodeNumber_idx" ON "VideoEpisode"("videoId", "seasonId", "episodeNumber");

-- CreateIndex
CREATE INDEX "VideoEpisode_videoId_seasonId_idx" ON "VideoEpisode"("videoId", "seasonId");

-- CreateIndex
CREATE INDEX "VideoEpisode_videoId_idx" ON "VideoEpisode"("videoId");

-- CreateIndex
CREATE INDEX "VideoEpisode_seasonId_idx" ON "VideoEpisode"("seasonId");

-- CreateIndex
CREATE INDEX "VideoEpisode_iso6391_idx" ON "VideoEpisode"("iso6391");

-- CreateIndex
CREATE INDEX "VideoEpisode_iso6391_iso31661_idx" ON "VideoEpisode"("iso6391", "iso31661");

-- CreateIndex
CREATE UNIQUE INDEX "VideoEpisode_videoId_seasonId_episodeNumber_key" ON "VideoEpisode"("videoId", "seasonId", "episodeNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Keyword_name_key" ON "Keyword"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Keyword_tmdbId_key" ON "Keyword"("tmdbId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoKeyword_videoId_keywordId_key" ON "VideoKeyword"("videoId", "keywordId");

-- CreateIndex
CREATE INDEX "VideoVideo_videoId_key_idx" ON "VideoVideo"("videoId", "key");

-- CreateIndex
CREATE INDEX "VideoVideo_videoId_idx" ON "VideoVideo"("videoId");

-- CreateIndex
CREATE INDEX "VideoVideo_iso6391_idx" ON "VideoVideo"("iso6391");

-- CreateIndex
CREATE INDEX "VideoVideo_iso6391_iso31661_idx" ON "VideoVideo"("iso6391", "iso31661");

-- CreateIndex
CREATE INDEX "VideoVideo_type_idx" ON "VideoVideo"("type");

-- CreateIndex
CREATE INDEX "VideoVideo_site_idx" ON "VideoVideo"("site");

-- CreateIndex
CREATE INDEX "VideoVideo_official_idx" ON "VideoVideo"("official");

-- CreateIndex
CREATE UNIQUE INDEX "VideoVideo_videoId_key_key" ON "VideoVideo"("videoId", "key");

-- CreateIndex
CREATE UNIQUE INDEX "Image_filePath_key" ON "Image"("filePath");

-- CreateIndex
CREATE INDEX "Image_language_idx" ON "Image"("language");

-- CreateIndex
CREATE INDEX "Image_voteAverage_idx" ON "Image"("voteAverage");

-- CreateIndex
CREATE INDEX "Image_voteCount_idx" ON "Image"("voteCount");

-- CreateIndex
CREATE INDEX "VideoImage_videoId_imageId_imageType_idx" ON "VideoImage"("videoId", "imageId", "imageType");

-- CreateIndex
CREATE INDEX "VideoImage_videoId_idx" ON "VideoImage"("videoId");

-- CreateIndex
CREATE INDEX "VideoImage_imageType_idx" ON "VideoImage"("imageType");

-- CreateIndex
CREATE UNIQUE INDEX "VideoImage_videoId_imageId_imageType_key" ON "VideoImage"("videoId", "imageId", "imageType");

-- CreateIndex
CREATE INDEX "Review_language_idx" ON "Review"("language");

-- CreateIndex
CREATE INDEX "Review_iso6391_idx" ON "Review"("iso6391");

-- CreateIndex
CREATE INDEX "Review_iso6391_iso31661_idx" ON "Review"("iso6391", "iso31661");

-- CreateIndex
CREATE INDEX "Review_author_idx" ON "Review"("author");

-- CreateIndex
CREATE INDEX "VideoReview_videoId_reviewId_idx" ON "VideoReview"("videoId", "reviewId");

-- CreateIndex
CREATE INDEX "VideoReview_videoId_idx" ON "VideoReview"("videoId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoReview_videoId_reviewId_key" ON "VideoReview"("videoId", "reviewId");

-- CreateIndex
CREATE UNIQUE INDEX "WatchProvider_name_key" ON "WatchProvider"("name");

-- CreateIndex
CREATE UNIQUE INDEX "WatchProvider_providerId_key" ON "WatchProvider"("providerId");

-- CreateIndex
CREATE INDEX "VideoWatchProvider_videoId_providerId_providerType_country_idx" ON "VideoWatchProvider"("videoId", "providerId", "providerType", "country");

-- CreateIndex
CREATE INDEX "VideoWatchProvider_videoId_idx" ON "VideoWatchProvider"("videoId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoWatchProvider_videoId_providerId_providerType_country_key" ON "VideoWatchProvider"("videoId", "providerId", "providerType", "country");

-- CreateIndex
CREATE INDEX "VideoAlternativeTitle_videoId_title_language_idx" ON "VideoAlternativeTitle"("videoId", "title", "language");

-- CreateIndex
CREATE INDEX "VideoAlternativeTitle_videoId_idx" ON "VideoAlternativeTitle"("videoId");

-- CreateIndex
CREATE INDEX "VideoAlternativeTitle_language_idx" ON "VideoAlternativeTitle"("language");

-- CreateIndex
CREATE INDEX "VideoAlternativeTitle_videoId_language_idx" ON "VideoAlternativeTitle"("videoId", "language");

-- CreateIndex
CREATE INDEX "VideoAlternativeTitle_iso3166_idx" ON "VideoAlternativeTitle"("iso3166");

-- CreateIndex
CREATE UNIQUE INDEX "VideoAlternativeTitle_videoId_title_language_key" ON "VideoAlternativeTitle"("videoId", "title", "language");

-- CreateIndex
CREATE INDEX "VideoReleaseDate_videoId_country_releaseDate_type_idx" ON "VideoReleaseDate"("videoId", "country", "releaseDate", "type");

-- CreateIndex
CREATE INDEX "VideoReleaseDate_videoId_idx" ON "VideoReleaseDate"("videoId");

-- CreateIndex
CREATE INDEX "VideoReleaseDate_country_idx" ON "VideoReleaseDate"("country");

-- CreateIndex
CREATE INDEX "VideoReleaseDate_releaseDate_idx" ON "VideoReleaseDate"("releaseDate");

-- CreateIndex
CREATE INDEX "VideoReleaseDate_type_idx" ON "VideoReleaseDate"("type");

-- CreateIndex
CREATE INDEX "VideoReleaseDate_videoId_country_idx" ON "VideoReleaseDate"("videoId", "country");

-- CreateIndex
CREATE UNIQUE INDEX "VideoReleaseDate_videoId_country_releaseDate_type_key" ON "VideoReleaseDate"("videoId", "country", "releaseDate", "type");

-- CreateIndex
CREATE INDEX "Translation_iso6391_idx" ON "Translation"("iso6391");

-- CreateIndex
CREATE INDEX "Translation_iso31661_idx" ON "Translation"("iso31661");

-- CreateIndex
CREATE INDEX "Translation_name_idx" ON "Translation"("name");

-- CreateIndex
CREATE INDEX "Translation_englishName_idx" ON "Translation"("englishName");

-- CreateIndex
CREATE UNIQUE INDEX "Translation_iso6391_iso31661_key" ON "Translation"("iso6391", "iso31661");

-- CreateIndex
CREATE INDEX "VideoTranslation_videoId_translationId_idx" ON "VideoTranslation"("videoId", "translationId");

-- CreateIndex
CREATE INDEX "VideoTranslation_videoId_idx" ON "VideoTranslation"("videoId");

-- CreateIndex
CREATE INDEX "VideoTranslation_translationId_idx" ON "VideoTranslation"("translationId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoTranslation_videoId_translationId_key" ON "VideoTranslation"("videoId", "translationId");

-- CreateIndex
CREATE INDEX "NetworkTranslation_networkId_idx" ON "NetworkTranslation"("networkId");

-- CreateIndex
CREATE INDEX "NetworkTranslation_iso6391_idx" ON "NetworkTranslation"("iso6391");

-- CreateIndex
CREATE INDEX "NetworkTranslation_iso31661_idx" ON "NetworkTranslation"("iso31661");

-- CreateIndex
CREATE UNIQUE INDEX "NetworkTranslation_networkId_iso6391_iso31661_key" ON "NetworkTranslation"("networkId", "iso6391", "iso31661");

-- CreateIndex
CREATE INDEX "VideoCollection_videoId_collectionId_idx" ON "VideoCollection"("videoId", "collectionId");

-- CreateIndex
CREATE INDEX "VideoCollection_videoId_idx" ON "VideoCollection"("videoId");

-- CreateIndex
CREATE INDEX "VideoCollection_collectionId_idx" ON "VideoCollection"("collectionId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoCollection_videoId_collectionId_key" ON "VideoCollection"("videoId", "collectionId");

-- CreateIndex
CREATE INDEX "CollectionPart_collectionId_idx" ON "CollectionPart"("collectionId");

-- CreateIndex
CREATE INDEX "CollectionPart_videoId_idx" ON "CollectionPart"("videoId");

-- CreateIndex
CREATE INDEX "CollectionPart_orderIndex_idx" ON "CollectionPart"("orderIndex");

-- CreateIndex
CREATE UNIQUE INDEX "CollectionPart_collectionId_videoId_key" ON "CollectionPart"("collectionId", "videoId");

-- CreateIndex
CREATE INDEX "CollectionTranslation_collectionId_idx" ON "CollectionTranslation"("collectionId");

-- CreateIndex
CREATE INDEX "CollectionTranslation_iso6391_idx" ON "CollectionTranslation"("iso6391");

-- CreateIndex
CREATE INDEX "CollectionTranslation_iso31661_idx" ON "CollectionTranslation"("iso31661");

-- CreateIndex
CREATE UNIQUE INDEX "CollectionTranslation_collectionId_iso6391_iso31661_key" ON "CollectionTranslation"("collectionId", "iso6391", "iso31661");

-- CreateIndex
CREATE INDEX "Collection_tmdbId_idx" ON "Collection"("tmdbId");

-- CreateIndex
CREATE INDEX "Collection_originalLanguage_idx" ON "Collection"("originalLanguage");

-- CreateIndex
CREATE UNIQUE INDEX "Genre_name_key" ON "Genre"("name");

-- CreateIndex
CREATE INDEX "Genre_tmdbId_idx" ON "Genre"("tmdbId");

-- CreateIndex
CREATE INDEX "Network_tmdbId_idx" ON "Network"("tmdbId");

-- CreateIndex
CREATE INDEX "Network_originCountry_idx" ON "Network"("originCountry");

-- CreateIndex
CREATE UNIQUE INDEX "Person_imdbId_key" ON "Person"("imdbId");

-- CreateIndex
CREATE INDEX "Person_imdbId_idx" ON "Person"("imdbId");

-- CreateIndex
CREATE INDEX "Person_tmdbId_idx" ON "Person"("tmdbId");

-- CreateIndex
CREATE INDEX "Torrent_infoHash_idx" ON "Torrent"("infoHash");

-- CreateIndex
CREATE INDEX "Torrent_name_idx" ON "Torrent"("name");

-- CreateIndex
CREATE INDEX "Torrent_status_idx" ON "Torrent"("status");

-- CreateIndex
CREATE INDEX "Torrent_createdAt_idx" ON "Torrent"("createdAt");

-- CreateIndex
CREATE INDEX "Torrent_updatedAt_idx" ON "Torrent"("updatedAt");

-- CreateIndex
CREATE INDEX "Torrent_lastAccessedAt_idx" ON "Torrent"("lastAccessedAt");

-- CreateIndex
CREATE INDEX "TorrentFile_torrentId_idx" ON "TorrentFile"("torrentId");

-- CreateIndex
CREATE INDEX "TorrentFile_index_idx" ON "TorrentFile"("index");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_role_idx" ON "User"("role");

-- CreateIndex
CREATE INDEX "User_createdAt_idx" ON "User"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Video_tmdbId_key" ON "Video"("tmdbId");

-- CreateIndex
CREATE INDEX "Video_imdbId_idx" ON "Video"("imdbId");

-- CreateIndex
CREATE INDEX "Video_tmdbId_idx" ON "Video"("tmdbId");

-- CreateIndex
CREATE INDEX "Video_mediaType_idx" ON "Video"("mediaType");

-- CreateIndex
CREATE INDEX "Video_ownerId_idx" ON "Video"("ownerId");

-- CreateIndex
CREATE INDEX "Video_isPublic_idx" ON "Video"("isPublic");

-- CreateIndex
CREATE INDEX "Video_createdAt_idx" ON "Video"("createdAt");

-- CreateIndex
CREATE INDEX "Video_updatedAt_idx" ON "Video"("updatedAt");

-- CreateIndex
CREATE INDEX "Video_status_idx" ON "Video"("status");

-- CreateIndex
CREATE INDEX "Video_collectionId_idx" ON "Video"("collectionId");

-- CreateIndex
CREATE INDEX "Video_adult_idx" ON "Video"("adult");

-- CreateIndex
CREATE INDEX "VideoGenre_videoId_genreId_idx" ON "VideoGenre"("videoId", "genreId");

-- CreateIndex
CREATE INDEX "VideoNetwork_videoId_networkId_idx" ON "VideoNetwork"("videoId", "networkId");

-- CreateIndex
CREATE INDEX "VideoTorrentLink_videoId_idx" ON "VideoTorrentLink"("videoId");

-- CreateIndex
CREATE INDEX "VideoTorrentLink_torrentId_idx" ON "VideoTorrentLink"("torrentId");

-- CreateIndex
CREATE INDEX "VideoTorrentLink_createdAt_idx" ON "VideoTorrentLink"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "VideoTorrentLink_videoId_torrentId_key" ON "VideoTorrentLink"("videoId", "torrentId");

-- AddForeignKey
ALTER TABLE "VideoTorrentLink" ADD CONSTRAINT "VideoTorrentLink_torrentId_fkey" FOREIGN KEY ("torrentId") REFERENCES "Torrent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PersonTranslation" ADD CONSTRAINT "PersonTranslation_personId_fkey" FOREIGN KEY ("personId") REFERENCES "Person"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCast" ADD CONSTRAINT "VideoCast_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCast" ADD CONSTRAINT "VideoCast_personId_fkey" FOREIGN KEY ("personId") REFERENCES "Person"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCrew" ADD CONSTRAINT "VideoCrew_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCrew" ADD CONSTRAINT "VideoCrew_personId_fkey" FOREIGN KEY ("personId") REFERENCES "Person"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCompany" ADD CONSTRAINT "VideoCompany_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCompany" ADD CONSTRAINT "VideoCompany_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCountry" ADD CONSTRAINT "VideoCountry_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCountry" ADD CONSTRAINT "VideoCountry_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoLanguage" ADD CONSTRAINT "VideoLanguage_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoLanguage" ADD CONSTRAINT "VideoLanguage_languageId_fkey" FOREIGN KEY ("languageId") REFERENCES "Language"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoSeason" ADD CONSTRAINT "VideoSeason_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoEpisode" ADD CONSTRAINT "VideoEpisode_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoEpisode" ADD CONSTRAINT "VideoEpisode_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "VideoSeason"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoKeyword" ADD CONSTRAINT "VideoKeyword_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoKeyword" ADD CONSTRAINT "VideoKeyword_keywordId_fkey" FOREIGN KEY ("keywordId") REFERENCES "Keyword"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoVideo" ADD CONSTRAINT "VideoVideo_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoImage" ADD CONSTRAINT "VideoImage_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoImage" ADD CONSTRAINT "VideoImage_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "Image"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoReview" ADD CONSTRAINT "VideoReview_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoReview" ADD CONSTRAINT "VideoReview_reviewId_fkey" FOREIGN KEY ("reviewId") REFERENCES "Review"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoWatchProvider" ADD CONSTRAINT "VideoWatchProvider_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoWatchProvider" ADD CONSTRAINT "VideoWatchProvider_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "WatchProvider"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoAlternativeTitle" ADD CONSTRAINT "VideoAlternativeTitle_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoReleaseDate" ADD CONSTRAINT "VideoReleaseDate_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoTranslation" ADD CONSTRAINT "VideoTranslation_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoTranslation" ADD CONSTRAINT "VideoTranslation_translationId_fkey" FOREIGN KEY ("translationId") REFERENCES "Translation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NetworkTranslation" ADD CONSTRAINT "NetworkTranslation_networkId_fkey" FOREIGN KEY ("networkId") REFERENCES "Network"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCollection" ADD CONSTRAINT "VideoCollection_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoCollection" ADD CONSTRAINT "VideoCollection_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "Collection"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CollectionPart" ADD CONSTRAINT "CollectionPart_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "Collection"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CollectionPart" ADD CONSTRAINT "CollectionPart_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CollectionTranslation" ADD CONSTRAINT "CollectionTranslation_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "Collection"("id") ON DELETE CASCADE ON UPDATE CASCADE;
