-- AlterTable
ALTER TABLE "Video" ADD COLUMN     "adult" BOOLEAN DEFAULT false,
ADD COLUMN     "collectionId" INTEGER,
ADD COLUMN     "originCountry" TEXT[],
ADD COLUMN     "video" BOOLEAN DEFAULT false;

-- CreateTable
CREATE TABLE "Collection" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "posterPath" TEXT,
    "backdropPath" TEXT,

    CONSTRAINT "Collection_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Collection_tmdbId_key" ON "Collection"("tmdbId");

-- CreateIndex
CREATE INDEX "Collection_name_idx" ON "Collection"("name");

-- AddForeignKey
ALTER TABLE "Video" ADD CONSTRAINT "Video_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "Collection"("id") ON DELETE SET NULL ON UPDATE CASCADE;
