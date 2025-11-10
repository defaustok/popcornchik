-- AlterTable
ALTER TABLE "VideoTorrentLink" ADD COLUMN     "audioBitrate" INTEGER DEFAULT 0,
ADD COLUMN     "pixelFormat" TEXT,
ADD COLUMN     "sampleRate" INTEGER DEFAULT 0,
ADD COLUMN     "videoBitrate" INTEGER DEFAULT 0;
