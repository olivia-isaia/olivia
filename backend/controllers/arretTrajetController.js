import { prisma } from "../utils/prismaClient.js";

export const getArretsByTrajet = async (req, res) => {
  try {
    const { trajetId } = req.params;
    const arrets = await prisma.arretTrajet.findMany({
      where: { trajetRef: Number(trajetId) },
      include: { arret: true },
      orderBy: { ordrePassage: "asc" },
    });
    res.json(arrets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
