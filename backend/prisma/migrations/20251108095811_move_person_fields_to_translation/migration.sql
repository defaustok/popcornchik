/*
  Warnings:

  - You are about to drop the column `biography` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Person` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Person_name_idx";

-- AlterTable
ALTER TABLE "Person" DROP COLUMN "biography",
DROP COLUMN "name";

-- CreateIndex
CREATE INDEX "PersonTranslation_name_idx" ON "PersonTranslation"("name");
