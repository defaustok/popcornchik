/*
  Warnings:

  - You are about to drop the column `adult` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `backdropPath` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `budget` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `firstAirDate` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `genres` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `homepage` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `inProduction` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `lastAirDate` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `numberOfEpisodes` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `numberOfSeasons` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `originCountry` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `originalLanguage` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `originalTitle` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `popularity` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `posterPath` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `productionCountries` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `releaseDate` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `revenue` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `runtime` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `spokenLanguages` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `tagline` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `video` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `voteAverage` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `voteCount` on the `Video` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Video" DROP COLUMN "adult",
DROP COLUMN "backdropPath",
DROP COLUMN "budget",
DROP COLUMN "description",
DROP COLUMN "firstAirDate",
DROP COLUMN "genres",
DROP COLUMN "homepage",
DROP COLUMN "inProduction",
DROP COLUMN "lastAirDate",
DROP COLUMN "numberOfEpisodes",
DROP COLUMN "numberOfSeasons",
DROP COLUMN "originCountry",
DROP COLUMN "originalLanguage",
DROP COLUMN "originalTitle",
DROP COLUMN "popularity",
DROP COLUMN "posterPath",
DROP COLUMN "productionCountries",
DROP COLUMN "releaseDate",
DROP COLUMN "revenue",
DROP COLUMN "runtime",
DROP COLUMN "spokenLanguages",
DROP COLUMN "status",
DROP COLUMN "tagline",
DROP COLUMN "video",
DROP COLUMN "voteAverage",
DROP COLUMN "voteCount";

-- AddForeignKey
ALTER TABLE "Video" ADD CONSTRAINT "Video_tmdbId_mediaType_fkey" FOREIGN KEY ("tmdbId", "mediaType") REFERENCES "TMDBData"("tmdbId", "mediaType") ON DELETE SET NULL ON UPDATE CASCADE;
