import express from "express";
import {
  addRecherche,
  getHistoriqueByUser,
} from "../controllers/historiqueRechercheController.js";

const router = express.Router();

router.post("/", addRecherche);
router.get("/user/:userId", getHistoriqueByUser);

export default router;
