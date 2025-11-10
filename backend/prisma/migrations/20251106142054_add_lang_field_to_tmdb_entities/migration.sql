/*
  Migration to add lang field to all TMDB entities for multi-language support
  This migration handles existing data by first adding lang as optional, then populating with 'en-US', then making required
*/

-- Drop existing indexes
DROP INDEX IF EXISTS "TMDBAlternativeTitle_tmdbId_title_iso3166_1_key";
DROP INDEX IF EXISTS "TMDBImage_tmdbId_filePath_key";
DROP INDEX IF EXISTS "TMDBKeyword_tmdbId_key";
DROP INDEX IF EXISTS "TMDBPerson_tmdbId_key";
DROP INDEX IF EXISTS "TMDBReleaseDate_tmdbId_iso3166_1_certification_releaseDate_key";
DROP INDEX IF EXISTS "TMDBReview_tmdbId_reviewId_key";
DROP INDEX IF EXISTS "TMDBTranslation_tmdbId_iso3166_1_iso639_1_key";
DROP INDEX IF EXISTS "TMDBVideo_videoId_key";
DROP INDEX IF EXISTS "TMDBVideoCredit_creditType_idx";
DROP INDEX IF EXISTS "TMDBVideoCredit_tmdbId_personId_creditType_department_job_c_key";
DROP INDEX IF EXISTS "TMDBWatchProvider_tmdbId_providerId_country_providerType_key";

-- Step 1: Add lang field as optional to all tables
ALTER TABLE "TMDBAlternativeTitle" ADD COLUMN "lang" TEXT;
ALTER TABLE "TMDBImage" ADD COLUMN "lang" TEXT;
ALTER TABLE "TMDBKeyword" ADD COLUMN "lang" TEXT;
ALTER TABLE "TMDBPerson" ADD COLUMN "lang" TEXT;
ALTER TABLE "TMDBReleaseDate" ADD COLUMN "lang" TEXT;
ALTER TABLE "TMDBReview" ADD COLUMN "lang" TEXT;
ALTER TABLE "TMDBTranslation" ADD COLUMN "lang" TEXT;
ALTER TABLE "TMDBVideo" ADD COLUMN "lang" TEXT;
ALTER TABLE "TMDBVideoCredit" ADD COLUMN "lang" TEXT;
ALTER TABLE "TMDBWatchProvider" ADD COLUMN "lang" TEXT;

-- Step 2: Populate existing data with 'en-US' as default language
UPDATE "TMDBAlternativeTitle" SET "lang" = 'en-US' WHERE "lang" IS NULL;
UPDATE "TMDBImage" SET "lang" = 'en-US' WHERE "lang" IS NULL;
UPDATE "TMDBKeyword" SET "lang" = 'en-US' WHERE "lang" IS NULL;
UPDATE "TMDBPerson" SET "lang" = 'en-US' WHERE "lang" IS NULL;
UPDATE "TMDBReleaseDate" SET "lang" = 'en-US' WHERE "lang" IS NULL;
UPDATE "TMDBReview" SET "lang" = 'en-US' WHERE "lang" IS NULL;
UPDATE "TMDBTranslation" SET "lang" = 'en-US' WHERE "lang" IS NULL;
UPDATE "TMDBVideo" SET "lang" = 'en-US' WHERE "lang" IS NULL;
UPDATE "TMDBVideoCredit" SET "lang" = 'en-US' WHERE "lang" IS NULL;
UPDATE "TMDBWatchProvider" SET "lang" = 'en-US' WHERE "lang" IS NULL;

-- Step 3: Make lang field required
ALTER TABLE "TMDBAlternativeTitle" ALTER COLUMN "lang" SET NOT NULL;
ALTER TABLE "TMDBImage" ALTER COLUMN "lang" SET NOT NULL;
ALTER TABLE "TMDBKeyword" ALTER COLUMN "lang" SET NOT NULL;
ALTER TABLE "TMDBPerson" ALTER COLUMN "lang" SET NOT NULL;
ALTER TABLE "TMDBReleaseDate" ALTER COLUMN "lang" SET NOT NULL;
ALTER TABLE "TMDBReview" ALTER COLUMN "lang" SET NOT NULL;
ALTER TABLE "TMDBTranslation" ALTER COLUMN "lang" SET NOT NULL;
ALTER TABLE "TMDBVideo" ALTER COLUMN "lang" SET NOT NULL;
ALTER TABLE "TMDBVideoCredit" ALTER COLUMN "lang" SET NOT NULL;
ALTER TABLE "TMDBWatchProvider" ALTER COLUMN "lang" SET NOT NULL;

-- Step 4: Update TMDBPerson biography field type
ALTER TABLE "TMDBPerson" ALTER COLUMN "biography" SET DATA TYPE TEXT;

-- Step 5: Update TMDBVideoCredit table structure
ALTER TABLE "TMDBVideoCredit" DROP COLUMN "creditType";
ALTER TABLE "TMDBVideoCredit" ADD COLUMN "name" TEXT NOT NULL DEFAULT '';
ALTER TABLE "TMDBVideoCredit" ADD COLUMN "profilePath" TEXT;
ALTER TABLE "TMDBVideoCredit" ALTER COLUMN "creditId" SET NOT NULL;

-- Step 6: Create new indexes
CREATE INDEX "TMDBAlternativeTitle_lang_idx" ON "TMDBAlternativeTitle"("lang");
CREATE UNIQUE INDEX "TMDBAlternativeTitle_tmdbId_lang_title_iso3166_1_key" ON "TMDBAlternativeTitle"("tmdbId", "lang", "title", "iso3166_1");

CREATE INDEX "TMDBImage_lang_idx" ON "TMDBImage"("lang");
CREATE UNIQUE INDEX "TMDBImage_tmdbId_lang_filePath_key" ON "TMDBImage"("tmdbId", "lang", "filePath");

CREATE INDEX "TMDBKeyword_tmdbId_idx" ON "TMDBKeyword"("tmdbId");
CREATE INDEX "TMDBKeyword_lang_idx" ON "TMDBKeyword"("lang");
CREATE UNIQUE INDEX "TMDBKeyword_tmdbId_lang_key" ON "TMDBKeyword"("tmdbId", "lang");

CREATE INDEX "TMDBPerson_tmdbId_idx" ON "TMDBPerson"("tmdbId");
CREATE INDEX "TMDBPerson_lang_idx" ON "TMDBPerson"("lang");
CREATE UNIQUE INDEX "TMDBPerson_tmdbId_lang_key" ON "TMDBPerson"("tmdbId", "lang");

CREATE INDEX "TMDBReleaseDate_lang_idx" ON "TMDBReleaseDate"("lang");
CREATE UNIQUE INDEX "TMDBReleaseDate_tmdbId_lang_iso3166_1_certification_release_key" ON "TMDBReleaseDate"("tmdbId", "lang", "iso3166_1", "certification", "releaseDate");

CREATE INDEX "TMDBReview_lang_idx" ON "TMDBReview"("lang");
CREATE UNIQUE INDEX "TMDBReview_tmdbId_lang_reviewId_key" ON "TMDBReview"("tmdbId", "lang", "reviewId");

CREATE INDEX "TMDBTranslation_lang_idx" ON "TMDBTranslation"("lang");
CREATE UNIQUE INDEX "TMDBTranslation_tmdbId_lang_iso3166_1_iso639_1_key" ON "TMDBTranslation"("tmdbId", "lang", "iso3166_1", "iso639_1");

CREATE INDEX "TMDBVideo_lang_idx" ON "TMDBVideo"("lang");
CREATE UNIQUE INDEX "TMDBVideo_tmdbId_lang_videoId_key" ON "TMDBVideo"("tmdbId", "lang", "videoId");

CREATE INDEX "TMDBVideoCredit_lang_idx" ON "TMDBVideoCredit"("lang");
CREATE INDEX "TMDBVideoCredit_mediaType_idx" ON "TMDBVideoCredit"("mediaType");
CREATE INDEX "TMDBVideoCredit_name_idx" ON "TMDBVideoCredit"("name");
CREATE INDEX "TMDBVideoCredit_creditId_idx" ON "TMDBVideoCredit"("creditId");
CREATE UNIQUE INDEX "TMDBVideoCredit_tmdbId_lang_creditId_key" ON "TMDBVideoCredit"("tmdbId", "lang", "creditId");

CREATE INDEX "TMDBWatchProvider_lang_idx" ON "TMDBWatchProvider"("lang");
CREATE UNIQUE INDEX "TMDBWatchProvider_tmdbId_lang_providerId_country_providerTy_key" ON "TMDBWatchProvider"("tmdbId", "lang", "providerId", "country", "providerType");
