/*
  Warnings:

  - You are about to alter the column `noOfShelves` on the `segments` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Double`.

*/
-- AlterTable
ALTER TABLE `segments` MODIFY `noOfShelves` DOUBLE NOT NULL;
