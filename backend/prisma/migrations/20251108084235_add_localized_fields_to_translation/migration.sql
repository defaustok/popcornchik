/*
  Warnings:

  - You are about to drop the column `backdropPath` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `overview` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `posterPath` on the `Video` table. All the data in the column will be lost.
  - You are about to drop the column `tagline` on the `Video` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Translation" ADD COLUMN     "backdropPath" TEXT,
ADD COLUMN     "posterPath" TEXT;

-- AlterTable
ALTER TABLE "Video" DROP COLUMN "backdropPath",
DROP COLUMN "overview",
DROP COLUMN "posterPath",
DROP COLUMN "tagline";
