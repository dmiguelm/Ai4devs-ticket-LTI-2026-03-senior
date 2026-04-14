/*
  Warnings:

  - You are about to drop the column `education` on the `Candidate` table. All the data in the column will be lost.
  - Made the column `phone` on table `Candidate` required. This step will fail if there are existing NULL values in that column.
  - Made the column `address` on table `Candidate` required. This step will fail if there are existing NULL values in that column.

*/
-- Update existing NULL values
UPDATE "Candidate" SET "phone" = '' WHERE "phone" IS NULL;
UPDATE "Candidate" SET "address" = '' WHERE "address" IS NULL;

-- AlterTable
ALTER TABLE "Candidate" DROP COLUMN "education",
ALTER COLUMN "phone" SET NOT NULL,
ALTER COLUMN "address" SET NOT NULL;

-- CreateTable
CREATE TABLE "Education" (
    "id" SERIAL NOT NULL,
    "candidateId" INTEGER NOT NULL,
    "institution" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Education_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Education" ADD CONSTRAINT "Education_candidateId_fkey" FOREIGN KEY ("candidateId") REFERENCES "Candidate"("id") ON DELETE CASCADE ON UPDATE CASCADE;
