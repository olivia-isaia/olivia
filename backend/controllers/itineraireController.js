import { prisma } from "../utils/prismaClient.js";

// Créer un itinéraire
export const createItineraire = async (req, res) => {
  try {
    const { utilisateurRef, departId, arriveeId, distanceKm, dureeEstimee } = req.body;

    const itineraire = await prisma.itineraire.create({
      data: {
        utilisateur: { connect: { idUser: utilisateurRef } }, // Correction : relation utilisateur
        departId,
        arriveeId,
        distanceKm,
        dureeEstimee,
      },
    });

    res.status(201).json(itineraire);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupérer les itinéraires d'un utilisateur
export const getItinerairesByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const itin = await prisma.itineraire.findMany({
      where: { utilisateur: { idUser: Number(userId) } }, // Correction : relation utilisateur
      include: {
        depart: true,
        arrivee: true,
      },
    });

    res.json(itin);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Chercher un itinéraire entre deux arrêts et sauvegarder l'historique
export const chercherItineraire = async (req, res) => {
  try {
    const { userId, departId, arriveeId } = req.body;

    // 1️⃣ Rechercher tous les trajets avec leurs arrêts
    const trajets = await prisma.trajet.findMany({
      include: {
        bus: true,
        arretTrajets: {
          include: { arret: true },
          orderBy: { ordrePassage: 'asc' },
        },
      },
    });

    // 2️⃣ Filtrer les trajets où départ vient avant arrivée
    const trajetsValides = trajets.filter(trajet => {
      const indices = trajet.arretTrajets.map(at => at.arretRef);
      return indices.includes(departId) &&
             indices.includes(arriveeId) &&
             indices.indexOf(departId) < indices.indexOf(arriveeId);
    });

    // 3️⃣ Enregistrer la recherche dans l'historique
    if (userId) {
      await prisma.historiqueRecherche.create({
        data: {
          depart: departId,
          arrivee: arriveeId,
          resultat: `Nombre de trajets trouvés : ${trajetsValides.length}`,
          dateRecherche: new Date(),
          utilisateur: { connect: { idUser: userId } }, // Correction : relation utilisateur
        },
      });
    }

    res.json({ trajets: trajetsValides, total: trajetsValides.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
