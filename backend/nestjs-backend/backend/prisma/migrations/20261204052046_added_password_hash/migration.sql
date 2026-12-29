/*
  Warnings:

  - Added the required column `passwordHash` to the `RoastlyUser` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "RoastlyUser" ADD COLUMN     "passwordHash" TEXT NOT NULL;
