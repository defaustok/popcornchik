-- AlterTable
ALTER TABLE "VideoTorrentLink" ADD COLUMN     "audioTracks" JSONB,
ADD COLUMN     "downvotes" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "subtitleTracks" JSONB,
ADD COLUMN     "upvotes" INTEGER NOT NULL DEFAULT 0;
