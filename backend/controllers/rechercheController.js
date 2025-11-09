// controllers/rechercheController.js
import { prisma } from "../utils/prismaClient.js";

/**
 * POST /api/recherche
 * Body: { userId?: number, departId: number, arriveeId: number }
 */
export const chercherItineraire = async (req, res) => {
  try {
    let userId = req.body.userId ?? null;
    let departId = Number(req.body.departId ?? req.query.departId);
    let arriveeId = Number(req.body.arriveeId ?? req.query.arriveeId);

    if (Number.isNaN(departId) || Number.isNaN(arriveeId)) {
      return res.status(400).json({ error: "departId et arriveeId sont requis (nombres)." });
    }
    if (userId != null) {
      userId = Number(userId);
      if (Number.isNaN(userId)) userId = null;
    }

    const trajets = await prisma.trajet.findMany({
      where: {
        arretTrajets: { some: { arretRef: departId } },
        AND: { arretTrajets: { some: { arretRef: arriveeId } } },
      },
      include: {
        bus: { include: { primus: true, terminus: true } },
        arretTrajets: {
          include: { arret: true },
          orderBy: { ordrePassage: "asc" },
        },
      },
    });

    const results = [];
    for (const t of trajets) {
      const allowed = t.typeTrajet === "Aller" ? ["Aller", "LesDeux"] : ["Retour", "LesDeux"];
      const orderedStops = t.arretTrajets.filter((at) => allowed.includes(at.direction));
      const fromIdx = orderedStops.findIndex((s) => s.arretRef === departId);
      const toIdx = orderedStops.findIndex((s) => s.arretRef === arriveeId);
      if (fromIdx === -1 || toIdx === -1 || fromIdx >= toIdx) continue;

      const segment = orderedStops.slice(fromIdx, toIdx + 1);
      results.push({
        bus: {
          id: String(t.bus.idBus),
          numero: `Ligne ${t.bus.numeroBus}`,
          itineraire: `${t.bus.primus?.nomArret ?? "—"} - ${t.bus.terminus?.nomArret ?? "—"}`,
          depart: t.bus.primus?.nomArret ?? "—",
          arrivee: t.bus.terminus?.nomArret ?? "—",
          horaire: "Non spécifié",
          tarif: "Non spécifié",
        },
        trajet: { id: t.idTrajet, type: t.typeTrajet },
        segment: segment.map((s) => ({
          id: s.arret.idArret,
          nom: s.arret.nomArret,
          ordre: s.ordrePassage,
          direction: s.direction,
          lat: s.arret.latitude,
          lng: s.arret.longitude,
        })),
        nbArrets: segment.length,
      });
    }

    if (userId) {
      try {
        await prisma.historiqueRecherche.create({
          data: {
            depart: { connect: { idArret: departId } },
            arrivee: { connect: { idArret: arriveeId } },
            resultat: `Trajets trouvés: ${results.length}`,
            utilisateur: { connect: { idUser: userId } },
          },
        });
      } catch (err) {
        console.warn("HistoriqueRecherche non enregistré:", err?.message || err);
      }
    }

    results.sort((a, b) => a.nbArrets - b.nbArrets);
    return res.json({ count: results.length, results });
  } catch (error) {
    console.error("Erreur chercherItineraire:", error);
    return res.status(500).json({ error: error.message || "Erreur serveur" });
  }
};

/**
 * GET /api/recherche?departId=..&arriveeId=..
 * Pratique pour tester directement dans le navigateur.
 */
export const chercherItineraireGet = async (req, res) => {
  req.body = {
    departId: req.query.departId,
    arriveeId: req.query.arriveeId,
    userId: undefined,
  };
  return chercherItineraire(req, res);
};