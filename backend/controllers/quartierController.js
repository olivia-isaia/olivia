import { prisma } from "../utils/prismaClient.js";

export const getAllQuartiers = async (req, res) => {
  try {
    const quartiers = await prisma.quartier.findMany({ include: { ville: true } });
    res.json(quartiers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getQuartiersByVille = async (req, res) => {
  try {
    const { villeId } = req.params;
    const quartiers = await prisma.quartier.findMany({
      where: { villeRef: Number(villeId) },
    });
    res.json(quartiers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createQuartier = async (req, res) => {
  try {
    const { nomQuartier, villeRef } = req.body;
    const quartier = await prisma.quartier.create({ data: { nomQuartier, villeRef } });
    res.status(201).json(quartier);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
