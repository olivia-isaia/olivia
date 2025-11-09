import { prisma } from "../utils/prismaClient.js";

export const getAllVilles = async (req, res) => {
  try {
    const villes = await prisma.ville.findMany();
    res.json(villes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getVilleById = async (req, res) => {
  try {
    const { id } = req.params;
    const ville = await prisma.ville.findUnique({
      where: { idVille: Number(id) },
      include: { quartiers: true, bus: true },
    });
    if (!ville) return res.status(404).json({ error: "Ville non trouvée" });
    res.json(ville);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createVille = async (req, res) => {
  try {
    const { nomVille, codePostal, pays } = req.body;
    const ville = await prisma.ville.create({
      data: { nomVille, codePostal, pays },
    });
    res.status(201).json(ville);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateVille = async (req, res) => {
  try {
    const { id } = req.params;
    const ville = await prisma.ville.update({
      where: { idVille: Number(id) },
      data: req.body,
    });
    res.json(ville);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteVille = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.ville.delete({ where: { idVille: Number(id) } });
    res.json({ message: "Ville supprimée" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
