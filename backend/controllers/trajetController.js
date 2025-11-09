import { prisma } from "../utils/prismaClient.js";

export const getAllTrajets = async (req, res) => {
  try {
    const trajets = await prisma.trajet.findMany({
      include: { bus: true, arretTrajets: true },
    });
    res.json(trajets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
