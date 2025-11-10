-- DropIndex
DROP INDEX "Translation_iso6391_iso31661_key";

-- AlterTable
ALTER TABLE "CollectionTranslation" ADD COLUMN     "backdropPath" TEXT,
ADD COLUMN     "posterPath" TEXT;

-- CreateIndex
CREATE INDEX "Translation_iso6391_iso31661_idx" ON "Translation"("iso6391", "iso31661");
