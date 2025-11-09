import express from "express";
import {
  ajouterContribution,
  getAllContributions,
  validerContribution,
  rejeterContribution,
} from "../controllers/contributionController.js";

const router = express.Router();

// Routes principales
router.post("/", ajouterContribution);
router.get("/", getAllContributions);

// Routes d'administration
router.put("/:id/valider", validerContribution);
router.put("/:id/rejeter", rejeterContribution);

export default router;
