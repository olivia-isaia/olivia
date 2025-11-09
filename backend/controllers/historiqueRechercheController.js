import { prisma } from "../utils/prismaClient.js";

export const addRecherche = async (req, res) => {
  try {
    const { userRef, depart, arrivee, resultat } = req.body;
    const h = await prisma.historiqueRecherche.create({
      data: { userRef, depart, arrivee, resultat, dateRecherche: new Date() },
    });
    res.status(201).json(h);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getHistoriqueByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const h = await prisma.historiqueRecherche.findMany({
      where: { userRef: Number(userId) },
      include: { depart: true, arrivee: true },
      orderBy: { dateRecherche: "desc" },
    });
    res.json(h);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
