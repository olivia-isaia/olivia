const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// 🔹 Lire toutes les statistiques
const getStatistiques = async (req, res) => {
  try {
    const stats = await prisma.statistique.findMany({
      include: { client: true, Admin: true },
    });
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Créer une statistique
const createStatistique = async (req, res) => {
  try {
    const { valeur, type_stat, id_client, adminId_admin } = req.body;
    const stat = await prisma.statistique.create({
      data: { valeur, type_stat, id_client, adminId_admin },
    });
    res.status(201).json(stat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getStatistiques, createStatistique };
