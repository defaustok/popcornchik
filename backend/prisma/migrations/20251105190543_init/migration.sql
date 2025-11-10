-- CreateTable
CREATE TABLE "Video" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "isPublic" BOOLEAN NOT NULL DEFAULT true,
    "ownerId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Video_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoTorrentLink" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "magnetUri" TEXT NOT NULL,
    "infoHash" TEXT,
    "label" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VideoTorrentLink_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "VideoTorrentLink_infoHash_idx" ON "VideoTorrentLink"("infoHash");

-- CreateIndex
CREATE UNIQUE INDEX "VideoTorrentLink_videoId_magnetUri_key" ON "VideoTorrentLink"("videoId", "magnetUri");

-- AddForeignKey
ALTER TABLE "Video" ADD CONSTRAINT "Video_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoTorrentLink" ADD CONSTRAINT "VideoTorrentLink_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;
