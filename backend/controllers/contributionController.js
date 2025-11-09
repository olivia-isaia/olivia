import { prisma } from "../utils/prismaClient.js";

// 🟢 Ajouter une contribution
export const ajouterContribution = async (req, res) => {
  try {
    const { utilisateurRef, typeContribution, details } = req.body;

    if (!utilisateurRef || !typeContribution) {
      return res.status(400).json({ error: "utilisateurRef et typeContribution sont requis." });
    }

    const contribution = await prisma.contribution.create({
      data: {
        utilisateur: { connect: { idUser: Number(utilisateurRef) } },
        typeContribution,
        details,
      },
    });

    res.status(201).json(contribution);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🟡 Récupérer toutes les contributions
export const getAllContributions = async (req, res) => {
  try {
    const contributions = await prisma.contribution.findMany({
      include: { utilisateur: true },
      orderBy: { dateSoumission: "desc" },
    });
    res.json(contributions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🟣 Valider une contribution (Admin)
export const validerContribution = async (req, res) => {
  try {
    const { id } = req.params;
    const contribution = await prisma.contribution.update({
      where: { idContribution: Number(id) },
      data: {
        statut: "Validee",
        dateValidation: new Date(),
      },
    });
    res.json(contribution);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔴 Rejeter une contribution (Admin)
export const rejeterContribution = async (req, res) => {
  try {
    const { id } = req.params;
    const contribution = await prisma.contribution.update({
      where: { idContribution: Number(id) },
      data: {
        statut: "Rejetee",
        dateValidation: new Date(),
      },
    });
    res.json(contribution);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
