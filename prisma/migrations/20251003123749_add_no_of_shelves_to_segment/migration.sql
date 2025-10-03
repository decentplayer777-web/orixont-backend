/*
  Warnings:

  - Added the required column `noOfShelves` to the `segments` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `segments` ADD COLUMN `noOfShelves` INTEGER NOT NULL;
