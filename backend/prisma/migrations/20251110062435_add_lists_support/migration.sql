-- CreateTable
CREATE TABLE "List" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "list_type" TEXT NOT NULL,
    "item_count" INTEGER NOT NULL,
    "favorite_count" INTEGER NOT NULL,
    "posterPath" TEXT,
    "iso_639_1" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "List_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ListTranslation" (
    "id" SERIAL NOT NULL,
    "listId" INTEGER NOT NULL,
    "iso6391" TEXT NOT NULL,
    "iso31661" TEXT NOT NULL,
    "name" TEXT,
    "englishName" TEXT,
    "description" TEXT,

    CONSTRAINT "ListTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VideoList" (
    "id" SERIAL NOT NULL,
    "videoId" INTEGER NOT NULL,
    "listId" INTEGER NOT NULL,

    CONSTRAINT "VideoList_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "List_tmdbId_key" ON "List"("tmdbId");

-- CreateIndex
CREATE INDEX "List_tmdbId_idx" ON "List"("tmdbId");

-- CreateIndex
CREATE INDEX "List_name_idx" ON "List"("name");

-- CreateIndex
CREATE INDEX "List_list_type_idx" ON "List"("list_type");

-- CreateIndex
CREATE INDEX "List_iso_639_1_idx" ON "List"("iso_639_1");

-- CreateIndex
CREATE INDEX "ListTranslation_listId_idx" ON "ListTranslation"("listId");

-- CreateIndex
CREATE INDEX "ListTranslation_iso6391_idx" ON "ListTranslation"("iso6391");

-- CreateIndex
CREATE INDEX "ListTranslation_iso31661_idx" ON "ListTranslation"("iso31661");

-- CreateIndex
CREATE UNIQUE INDEX "ListTranslation_listId_iso6391_iso31661_key" ON "ListTranslation"("listId", "iso6391", "iso31661");

-- CreateIndex
CREATE INDEX "VideoList_videoId_idx" ON "VideoList"("videoId");

-- CreateIndex
CREATE INDEX "VideoList_listId_idx" ON "VideoList"("listId");

-- CreateIndex
CREATE UNIQUE INDEX "VideoList_videoId_listId_key" ON "VideoList"("videoId", "listId");

-- AddForeignKey
ALTER TABLE "ListTranslation" ADD CONSTRAINT "ListTranslation_listId_fkey" FOREIGN KEY ("listId") REFERENCES "List"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoList" ADD CONSTRAINT "VideoList_videoId_fkey" FOREIGN KEY ("videoId") REFERENCES "Video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VideoList" ADD CONSTRAINT "VideoList_listId_fkey" FOREIGN KEY ("listId") REFERENCES "List"("id") ON DELETE CASCADE ON UPDATE CASCADE;
