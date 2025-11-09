import express from "express";
import {
  getAllQuartiers,
  getQuartiersByVille,
  createQuartier,
} from "../controllers/quartierController.js";

const router = express.Router();

router.get("/", getAllQuartiers);
router.get("/ville/:villeId", getQuartiersByVille);
router.post("/", createQuartier);

export default router;
