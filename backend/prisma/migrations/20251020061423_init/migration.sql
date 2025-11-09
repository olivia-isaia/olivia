-- CreateTable
CREATE TABLE "Admin" (
    "id_admin" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "mot_de_passe" TEXT NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id_admin")
);

-- CreateTable
CREATE TABLE "Client" (
    "id_client" SERIAL NOT NULL,
    "id_admin" INTEGER,
    "nom" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "mot_de_passe" TEXT NOT NULL,

    CONSTRAINT "Client_pkey" PRIMARY KEY ("id_client")
);

-- CreateTable
CREATE TABLE "Bus" (
    "id_bus" SERIAL NOT NULL,
    "id_trajet" INTEGER NOT NULL,
    "id_admin" INTEGER,
    "id_client" INTEGER,
    "num_bus" TEXT NOT NULL,
    "prix" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Bus_pkey" PRIMARY KEY ("id_bus")
);

-- CreateTable
CREATE TABLE "Trajet" (
    "id_trajet" SERIAL NOT NULL,
    "itineraire" TEXT NOT NULL,

    CONSTRAINT "Trajet_pkey" PRIMARY KEY ("id_trajet")
);

-- CreateTable
CREATE TABLE "Arret" (
    "id_arret" SERIAL NOT NULL,
    "arret" TEXT NOT NULL,

    CONSTRAINT "Arret_pkey" PRIMARY KEY ("id_arret")
);

-- CreateTable
CREATE TABLE "TrajetArret" (
    "id_trajet" INTEGER NOT NULL,
    "id_arret" INTEGER NOT NULL,
    "ordre" INTEGER NOT NULL,

    CONSTRAINT "TrajetArret_pkey" PRIMARY KEY ("id_trajet","id_arret")
);

-- CreateTable
CREATE TABLE "Commentaire" (
    "id_commentaire" SERIAL NOT NULL,
    "id_client" INTEGER,
    "id_admin" INTEGER,
    "contenu" TEXT NOT NULL,
    "statut" TEXT,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Commentaire_pkey" PRIMARY KEY ("id_commentaire")
);

-- CreateTable
CREATE TABLE "Contribution" (
    "id_contribution" SERIAL NOT NULL,
    "id_client" INTEGER,
    "id_admin" INTEGER,
    "contenu" TEXT NOT NULL,
    "statut" TEXT,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Contribution_pkey" PRIMARY KEY ("id_contribution")
);

-- CreateTable
CREATE TABLE "Statistique" (
    "id_statistique" SERIAL NOT NULL,
    "id_client" INTEGER,
    "valeur" DOUBLE PRECISION NOT NULL,
    "type_stat" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "adminId_admin" INTEGER,

    CONSTRAINT "Statistique_pkey" PRIMARY KEY ("id_statistique")
);

-- AddForeignKey
ALTER TABLE "Client" ADD CONSTRAINT "Client_id_admin_fkey" FOREIGN KEY ("id_admin") REFERENCES "Admin"("id_admin") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_id_admin_fkey" FOREIGN KEY ("id_admin") REFERENCES "Admin"("id_admin") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_id_client_fkey" FOREIGN KEY ("id_client") REFERENCES "Client"("id_client") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_id_trajet_fkey" FOREIGN KEY ("id_trajet") REFERENCES "Trajet"("id_trajet") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrajetArret" ADD CONSTRAINT "TrajetArret_id_trajet_fkey" FOREIGN KEY ("id_trajet") REFERENCES "Trajet"("id_trajet") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrajetArret" ADD CONSTRAINT "TrajetArret_id_arret_fkey" FOREIGN KEY ("id_arret") REFERENCES "Arret"("id_arret") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Commentaire" ADD CONSTRAINT "Commentaire_id_client_fkey" FOREIGN KEY ("id_client") REFERENCES "Client"("id_client") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Commentaire" ADD CONSTRAINT "Commentaire_id_admin_fkey" FOREIGN KEY ("id_admin") REFERENCES "Admin"("id_admin") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contribution" ADD CONSTRAINT "Contribution_id_client_fkey" FOREIGN KEY ("id_client") REFERENCES "Client"("id_client") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contribution" ADD CONSTRAINT "Contribution_id_admin_fkey" FOREIGN KEY ("id_admin") REFERENCES "Admin"("id_admin") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Statistique" ADD CONSTRAINT "Statistique_id_client_fkey" FOREIGN KEY ("id_client") REFERENCES "Client"("id_client") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Statistique" ADD CONSTRAINT "Statistique_adminId_admin_fkey" FOREIGN KEY ("adminId_admin") REFERENCES "Admin"("id_admin") ON DELETE SET NULL ON UPDATE CASCADE;
