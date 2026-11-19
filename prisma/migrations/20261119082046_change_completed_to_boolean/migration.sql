/*
  Warnings:

  - You are about to alter the column `completed` on the `Task` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `TinyInt`.

*/
-- AlterTable
ALTER TABLE `Task` MODIFY `completed` BOOLEAN NULL DEFAULT false;
