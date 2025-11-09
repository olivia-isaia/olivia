// controllers/busController.js
import { prisma } from "../utils/prismaClient.js";

function mapBusForHome(b) {
  return {
    id: String(b.idBus),
    numero: `Ligne ${b.numeroBus}`,
    itineraire: `${b.primus?.nomArret ?? "—"} - ${b.terminus?.nomArret ?? "—"}`,
    depart: b.primus?.nomArret ?? "—",
    arrivee: b.terminus?.nomArret ?? "—",
    horaire: "Non spécifié",
    tarif: "Non spécifié",
  };
}

// GET /api/bus?q=&sort=recent|id_asc|id_desc&limit=&skip=
export const listBusesForHome = async (req, res) => {
  try {
    const q = (req.query.q ?? "").toString().trim();
    const sort = (req.query.sort ?? "").toString();
    const take = Math.min(parseInt(req.query.limit ?? req.query.take ?? "50", 10) || 50, 100);
    const skip = parseInt(req.query.skip ?? "0", 10) || 0;

    let where;
    if (q) {
      const qInt = parseInt(q.replace(/\D/g, ""), 10);
      const OR = [
        { primus: { is: { nomArret: { contains: q, mode: "insensitive" } } } },
        { terminus: { is: { nomArret: { contains: q, mode: "insensitive" } } } },
        {
          trajets: {
            some: {
              arretTrajets: {
                some: { arret: { nomArret: { contains: q, mode: "insensitive" } } },
              },
            },
          },
        },
      ];
      if (!Number.isNaN(qInt)) OR.push({ numeroBus: qInt });
      where = { OR };
    }

    let orderBy = { idBus: "asc" };
    if (sort === "recent" || sort === "id_desc") orderBy = { idBus: "desc" };
    if (sort === "id_asc") orderBy = { idBus: "asc" };

    const buses = await prisma.bus.findMany({
      where,
      include: { primus: true, terminus: true },
      orderBy,
      take,
      skip,
    });

    res.json(buses.map(mapBusForHome));
  } catch (e) {
    console.error("GET /api/bus error:", e);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// GET /api/bus/:id
export const getBusDetails = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: "id invalide" });

    const bus = await prisma.bus.findUnique({
      where: { idBus: id },
      include: {
        primus: true,
        terminus: true,
        trajets: {
          include: {
            arretTrajets: { include: { arret: true }, orderBy: { ordrePassage: "asc" } },
          },
          orderBy: { idTrajet: "asc" },
        },
      },
    });

    if (!bus) return res.status(404).json({ error: "Bus non trouvé" });

    const payload = {
      ...mapBusForHome(bus),
      trajets: bus.trajets.map((t) => ({
        id: t.idTrajet,
        type: t.typeTrajet,
        stops: t.arretTrajets.map((at) => ({
          id: at.arret.idArret,
          nom: at.arret.nomArret,
          ordre: at.ordrePassage,
          direction: at.direction,
          lat: at.arret.latitude,
          lng: at.arret.longitude,
        })),
      })),
    };
    res.json(payload);
  } catch (e) {
    console.error("GET /api/bus/:id error:", e);
    res.status(500).json({ error: "Erreur serveur" });
  }
};