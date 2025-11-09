import express from "express";
import {
  getAllArrets,
  getArretsByQuartier,
  createArret,
} from "../controllers/arretBusController.js";

const router = express.Router();

router.get("/", getAllArrets);
router.get("/quartier/:quartierId", getArretsByQuartier);
router.post("/", createArret);

export default router;
