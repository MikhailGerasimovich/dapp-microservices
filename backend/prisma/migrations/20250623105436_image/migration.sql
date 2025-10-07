/*
  Warnings:

  - Made the column `imageUrl` on table `Auction` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Auction" ALTER COLUMN "imageUrl" SET NOT NULL;
