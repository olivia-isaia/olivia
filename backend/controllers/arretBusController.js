import { prisma } from "../utils/prismaClient.js";

export const getAllArrets = async (req, res) => {
  try {
    const arrets = await prisma.arretBus.findMany({ include: { quartier: true } });
    res.json(arrets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getArretsByQuartier = async (req, res) => {
  try {
    const { quartierId } = req.params;
    const arrets = await prisma.arretBus.findMany({
      where: { quartierRef: Number(quartierId) },
    });
    res.json(arrets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createArret = async (req, res) => {
  try {
    const { nomArret, latitude, longitude, quartierRef } = req.body;
    const arret = await prisma.arretBus.create({
      data: { nomArret, latitude, longitude, quartierRef },
    });
    res.status(201).json(arret);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
