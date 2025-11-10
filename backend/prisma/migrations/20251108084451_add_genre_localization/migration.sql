/*
  Warnings:

  - You are about to drop the column `name` on the `Genre` table. All the data in the column will be lost.
  - You are about to alter the column `title` on the `Translation` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(500)`.
  - You are about to drop the column `title` on the `Video` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Genre_name_idx";

-- DropIndex
DROP INDEX "Genre_name_key";

-- AlterTable
ALTER TABLE "Genre" DROP COLUMN "name";

-- AlterTable
ALTER TABLE "Translation" ALTER COLUMN "title" SET DATA TYPE VARCHAR(500);

-- AlterTable
ALTER TABLE "Video" DROP COLUMN "title";

-- CreateTable
CREATE TABLE "GenreTranslation" (
    "id" SERIAL NOT NULL,
    "genreId" INTEGER NOT NULL,
    "iso6391" VARCHAR(10) NOT NULL,
    "iso31661" VARCHAR(10) NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "englishName" VARCHAR(200),

    CONSTRAINT "GenreTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "GenreTranslation_genreId_idx" ON "GenreTranslation"("genreId");

-- CreateIndex
CREATE INDEX "GenreTranslation_iso6391_idx" ON "GenreTranslation"("iso6391");

-- CreateIndex
CREATE INDEX "GenreTranslation_iso31661_idx" ON "GenreTranslation"("iso31661");

-- CreateIndex
CREATE UNIQUE INDEX "GenreTranslation_genreId_iso6391_iso31661_key" ON "GenreTranslation"("genreId", "iso6391", "iso31661");

-- AddForeignKey
ALTER TABLE "GenreTranslation" ADD CONSTRAINT "GenreTranslation_genreId_fkey" FOREIGN KEY ("genreId") REFERENCES "Genre"("id") ON DELETE CASCADE ON UPDATE CASCADE;
