import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../utils/prismaClient.js";

function sanitizeUser(u) {
  return { idUser: u.idUser, nom: u.nom, email: u.email, role: u.role };
}

export const register = async (req, res) => {
  try {
    const { nom, email, motDePasse, role } = req.body;
    if (!nom || !email || !motDePasse) {
      return res.status(400).json({ error: "nom, email, motDePasse requis" });
    }
    const hashed = await bcrypt.hash(motDePasse, 10);
    const user = await prisma.utilisateur.create({
      data: { nom, email, motDePasse: hashed, role: role ?? "User" },
    });
    return res.status(201).json(sanitizeUser(user));
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ error: "Email déjà utilisé" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;
    if (!email || !motDePasse) {
      return res.status(400).json({ error: "email et motDePasse requis" });
    }
    const user = await prisma.utilisateur.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ error: "Utilisateur non trouvé" });

    const valid = await bcrypt.compare(motDePasse, user.motDePasse);
    if (!valid) return res.status(401).json({ error: "Mot de passe incorrect" });

    const token = jwt.sign(
      { id: user.idUser, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    res.json({ token, user: sanitizeUser(user) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/auth/me
export const me = async (req, res) => {
  try {
    const id = req.user?.id;
    if (!id) return res.status(401).json({ error: "Non authentifié" });
    const user = await prisma.utilisateur.findUnique({
      where: { idUser: id },
      select: { idUser: true, nom: true, email: true, role: true },
    });
    if (!user) return res.status(404).json({ error: "Utilisateur introuvable" });
    res.json(user);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};