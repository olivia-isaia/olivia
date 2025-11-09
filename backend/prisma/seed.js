import { prisma } from "../utils/prismaClient.js";

async function main() {
  console.log("🌱 Début du seed...");

  // Exemple : on crée un historique test pour l'utilisateur 1
  await prisma.historiqueRecherche.create({
    data: {
      userRef: 1,       // Assurez-vous que l'utilisateur 1 existe
      departId: 1,      // Arret existant
      arriveeId: 2,     // Arret existant
      resultat: "Nombre de trajets trouvés : 2",
    },
  });

  console.log("✅ HistoriqueRecherche créé pour test");
  console.log("🌱 Seed terminé !");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
