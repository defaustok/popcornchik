/*
  Warnings:

  - A unique constraint covering the columns `[imdbId]` on the table `Video` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `imdbId` to the `Video` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `VideoTorrentLink` table without a default value. This is not possible if the table is not empty.

*/
-- Step 1: Add imdbId as nullable first
ALTER TABLE "Video" ADD COLUMN "imdbId" TEXT;

-- Step 2: Add all the new torrent metadata fields
ALTER TABLE "VideoTorrentLink" ADD COLUMN "audioChannels" INTEGER DEFAULT 0,
ADD COLUMN "audioCodec" TEXT,
ADD COLUMN "bitrate" INTEGER DEFAULT 0,
ADD COLUMN "duration" INTEGER DEFAULT 0,
ADD COLUMN "format" TEXT,
ADD COLUMN "frameRate" DOUBLE PRECISION DEFAULT 0,
ADD COLUMN "languages" TEXT[],
ADD COLUMN "name" TEXT,
ADD COLUMN "quality" TEXT,
ADD COLUMN "resolution" TEXT,
ADD COLUMN "size" BIGINT DEFAULT 0,
ADD COLUMN "subtitles" TEXT[],
ADD COLUMN "updatedAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "videoCodec" TEXT;

-- Step 3: Update existing data
-- For existing videos, generate temporary imdbId based on title
UPDATE "Video" SET "imdbId" = 'temp_' || id::text WHERE "imdbId" IS NULL;

-- For existing VideoTorrentLink entries, set updatedAt
UPDATE "VideoTorrentLink" SET "updatedAt" = CURRENT_TIMESTAMP WHERE "updatedAt" IS NULL;

-- Step 4: Make imdbId required and add unique constraint
ALTER TABLE "Video" ALTER COLUMN "imdbId" SET NOT NULL;
CREATE UNIQUE INDEX "Video_imdbId_key" ON "Video"("imdbId");
