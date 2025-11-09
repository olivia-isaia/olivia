/*
  Warnings:

  - The primary key for the `Bus` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_admin` on the `Bus` table. All the data in the column will be lost.
  - You are about to drop the column `id_bus` on the `Bus` table. All the data in the column will be lost.
  - You are about to drop the column `id_client` on the `Bus` table. All the data in the column will be lost.
  - You are about to drop the column `id_trajet` on the `Bus` table. All the data in the column will be lost.
  - You are about to drop the column `num_bus` on the `Bus` table. All the data in the column will be lost.
  - You are about to drop the column `prix` on the `Bus` table. All the data in the column will be lost.
  - The primary key for the `Contribution` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `contenu` on the `Contribution` table. All the data in the column will be lost.
  - You are about to drop the column `date` on the `Contribution` table. All the data in the column will be lost.
  - You are about to drop the column `id_admin` on the `Contribution` table. All the data in the column will be lost.
  - You are about to drop the column `id_client` on the `Contribution` table. All the data in the column will be lost.
  - You are about to drop the column `id_contribution` on the `Contribution` table. All the data in the column will be lost.
  - The `statut` column on the `Contribution` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Trajet` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_trajet` on the `Trajet` table. All the data in the column will be lost.
  - You are about to drop the column `itineraire` on the `Trajet` table. All the data in the column will be lost.
  - You are about to drop the `Admin` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Arret` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Client` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Commentaire` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Statistique` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TrajetArret` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `numeroBus` to the `Bus` table without a default value. This is not possible if the table is not empty.
  - Added the required column `primusId` to the `Bus` table without a default value. This is not possible if the table is not empty.
  - Added the required column `terminusId` to the `Bus` table without a default value. This is not possible if the table is not empty.
  - Added the required column `villeRef` to the `Bus` table without a default value. This is not possible if the table is not empty.
  - Added the required column `typeContribution` to the `Contribution` table without a default value. This is not possible if the table is not empty.
  - Added the required column `utilisateurRef` to the `Contribution` table without a default value. This is not possible if the table is not empty.
  - Added the required column `busRef` to the `Trajet` table without a default value. This is not possible if the table is not empty.
  - Added the required column `typeTrajet` to the `Trajet` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('Admin', 'User');

-- CreateEnum
CREATE TYPE "TypeTrajet" AS ENUM ('Aller', 'Retour');

-- CreateEnum
CREATE TYPE "Direction" AS ENUM ('Aller', 'Retour', 'LesDeux');

-- CreateEnum
CREATE TYPE "TypeContribution" AS ENUM ('Ajout_Arret', 'Modification_Trajet', 'Signalement_Erreur');

-- CreateEnum
CREATE TYPE "Statut" AS ENUM ('En_attente', 'Validee', 'Rejetee');

-- DropForeignKey
ALTER TABLE "public"."Bus" DROP CONSTRAINT "Bus_id_admin_fkey";

-- DropForeignKey
ALTER TABLE "public"."Bus" DROP CONSTRAINT "Bus_id_client_fkey";

-- DropForeignKey
ALTER TABLE "public"."Bus" DROP CONSTRAINT "Bus_id_trajet_fkey";

-- DropForeignKey
ALTER TABLE "public"."Client" DROP CONSTRAINT "Client_id_admin_fkey";

-- DropForeignKey
ALTER TABLE "public"."Commentaire" DROP CONSTRAINT "Commentaire_id_admin_fkey";

-- DropForeignKey
ALTER TABLE "public"."Commentaire" DROP CONSTRAINT "Commentaire_id_client_fkey";

-- DropForeignKey
ALTER TABLE "public"."Contribution" DROP CONSTRAINT "Contribution_id_admin_fkey";

-- DropForeignKey
ALTER TABLE "public"."Contribution" DROP CONSTRAINT "Contribution_id_client_fkey";

-- DropForeignKey
ALTER TABLE "public"."Statistique" DROP CONSTRAINT "Statistique_adminId_admin_fkey";

-- DropForeignKey
ALTER TABLE "public"."Statistique" DROP CONSTRAINT "Statistique_id_client_fkey";

-- DropForeignKey
ALTER TABLE "public"."TrajetArret" DROP CONSTRAINT "TrajetArret_id_arret_fkey";

-- DropForeignKey
ALTER TABLE "public"."TrajetArret" DROP CONSTRAINT "TrajetArret_id_trajet_fkey";

-- AlterTable
ALTER TABLE "Bus" DROP CONSTRAINT "Bus_pkey",
DROP COLUMN "id_admin",
DROP COLUMN "id_bus",
DROP COLUMN "id_client",
DROP COLUMN "id_trajet",
DROP COLUMN "num_bus",
DROP COLUMN "prix",
ADD COLUMN     "idBus" SERIAL NOT NULL,
ADD COLUMN     "numeroBus" INTEGER NOT NULL,
ADD COLUMN     "primusId" INTEGER NOT NULL,
ADD COLUMN     "terminusId" INTEGER NOT NULL,
ADD COLUMN     "villeRef" INTEGER NOT NULL,
ADD CONSTRAINT "Bus_pkey" PRIMARY KEY ("idBus");

-- AlterTable
ALTER TABLE "Contribution" DROP CONSTRAINT "Contribution_pkey",
DROP COLUMN "contenu",
DROP COLUMN "date",
DROP COLUMN "id_admin",
DROP COLUMN "id_client",
DROP COLUMN "id_contribution",
ADD COLUMN     "dateSoumission" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "dateValidation" TIMESTAMP(3),
ADD COLUMN     "details" TEXT,
ADD COLUMN     "idContribution" SERIAL NOT NULL,
ADD COLUMN     "typeContribution" "TypeContribution" NOT NULL,
ADD COLUMN     "utilisateurRef" INTEGER NOT NULL,
DROP COLUMN "statut",
ADD COLUMN     "statut" "Statut" NOT NULL DEFAULT 'En_attente',
ADD CONSTRAINT "Contribution_pkey" PRIMARY KEY ("idContribution");

-- AlterTable
ALTER TABLE "Trajet" DROP CONSTRAINT "Trajet_pkey",
DROP COLUMN "id_trajet",
DROP COLUMN "itineraire",
ADD COLUMN     "busRef" INTEGER NOT NULL,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "idTrajet" SERIAL NOT NULL,
ADD COLUMN     "typeTrajet" "TypeTrajet" NOT NULL,
ADD CONSTRAINT "Trajet_pkey" PRIMARY KEY ("idTrajet");

-- DropTable
DROP TABLE "public"."Admin";

-- DropTable
DROP TABLE "public"."Arret";

-- DropTable
DROP TABLE "public"."Client";

-- DropTable
DROP TABLE "public"."Commentaire";

-- DropTable
DROP TABLE "public"."Statistique";

-- DropTable
DROP TABLE "public"."TrajetArret";

-- CreateTable
CREATE TABLE "Ville" (
    "idVille" SERIAL NOT NULL,
    "nomVille" TEXT NOT NULL,
    "codePostal" TEXT,
    "pays" TEXT,

    CONSTRAINT "Ville_pkey" PRIMARY KEY ("idVille")
);

-- CreateTable
CREATE TABLE "Quartier" (
    "idQuartier" SERIAL NOT NULL,
    "nomQuartier" TEXT NOT NULL,
    "villeRef" INTEGER NOT NULL,

    CONSTRAINT "Quartier_pkey" PRIMARY KEY ("idQuartier")
);

-- CreateTable
CREATE TABLE "ArretBus" (
    "idArret" SERIAL NOT NULL,
    "nomArret" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "quartierRef" INTEGER NOT NULL,

    CONSTRAINT "ArretBus_pkey" PRIMARY KEY ("idArret")
);

-- CreateTable
CREATE TABLE "ArretTrajet" (
    "idArretTrajet" SERIAL NOT NULL,
    "trajetRef" INTEGER NOT NULL,
    "arretRef" INTEGER NOT NULL,
    "ordrePassage" INTEGER NOT NULL,
    "direction" "Direction" NOT NULL,

    CONSTRAINT "ArretTrajet_pkey" PRIMARY KEY ("idArretTrajet")
);

-- CreateTable
CREATE TABLE "Utilisateur" (
    "idUser" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "motDePasse" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'User',
    "reputation" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Utilisateur_pkey" PRIMARY KEY ("idUser")
);

-- CreateTable
CREATE TABLE "HistoriqueRecherche" (
    "idHistorique" SERIAL NOT NULL,
    "userRef" INTEGER NOT NULL,
    "departId" INTEGER NOT NULL,
    "arriveeId" INTEGER NOT NULL,
    "dateRecherche" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resultat" TEXT,

    CONSTRAINT "HistoriqueRecherche_pkey" PRIMARY KEY ("idHistorique")
);

-- CreateIndex
CREATE UNIQUE INDEX "Utilisateur_email_key" ON "Utilisateur"("email");

-- AddForeignKey
ALTER TABLE "Quartier" ADD CONSTRAINT "Quartier_villeRef_fkey" FOREIGN KEY ("villeRef") REFERENCES "Ville"("idVille") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ArretBus" ADD CONSTRAINT "ArretBus_quartierRef_fkey" FOREIGN KEY ("quartierRef") REFERENCES "Quartier"("idQuartier") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_primusId_fkey" FOREIGN KEY ("primusId") REFERENCES "ArretBus"("idArret") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_terminusId_fkey" FOREIGN KEY ("terminusId") REFERENCES "ArretBus"("idArret") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_villeRef_fkey" FOREIGN KEY ("villeRef") REFERENCES "Ville"("idVille") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trajet" ADD CONSTRAINT "Trajet_busRef_fkey" FOREIGN KEY ("busRef") REFERENCES "Bus"("idBus") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ArretTrajet" ADD CONSTRAINT "ArretTrajet_trajetRef_fkey" FOREIGN KEY ("trajetRef") REFERENCES "Trajet"("idTrajet") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ArretTrajet" ADD CONSTRAINT "ArretTrajet_arretRef_fkey" FOREIGN KEY ("arretRef") REFERENCES "ArretBus"("idArret") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contribution" ADD CONSTRAINT "Contribution_utilisateurRef_fkey" FOREIGN KEY ("utilisateurRef") REFERENCES "Utilisateur"("idUser") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoriqueRecherche" ADD CONSTRAINT "HistoriqueRecherche_userRef_fkey" FOREIGN KEY ("userRef") REFERENCES "Utilisateur"("idUser") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoriqueRecherche" ADD CONSTRAINT "HistoriqueRecherche_departId_fkey" FOREIGN KEY ("departId") REFERENCES "ArretBus"("idArret") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoriqueRecherche" ADD CONSTRAINT "HistoriqueRecherche_arriveeId_fkey" FOREIGN KEY ("arriveeId") REFERENCES "ArretBus"("idArret") ON DELETE RESTRICT ON UPDATE CASCADE;
