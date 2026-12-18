/*
  Warnings:

  - You are about to drop the column `status` on the `Photo` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Like_targetUserId_idx";

-- DropIndex
DROP INDEX "Member_created_idx";

-- DropIndex
DROP INDEX "Member_gender_dateOfBirth_idx";

-- DropIndex
DROP INDEX "Member_updated_idx";

-- DropIndex
DROP INDEX "Message_recipientId_created_idx";

-- DropIndex
DROP INDEX "Message_recipientId_dateRead_idx";

-- DropIndex
DROP INDEX "Message_senderId_created_idx";

-- DropIndex
DROP INDEX "Photo_memberId_idx";

-- AlterTable
ALTER TABLE "Like" ADD COLUMN     "memberId" TEXT;

-- AlterTable
ALTER TABLE "Member" ALTER COLUMN "description" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Photo" DROP COLUMN "status";

-- AddForeignKey
ALTER TABLE "Like" ADD CONSTRAINT "Like_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Member"("id") ON DELETE SET NULL ON UPDATE CASCADE;
