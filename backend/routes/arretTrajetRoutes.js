import express from "express";
import { getArretsByTrajet } from "../controllers/arretTrajetController.js";

const router = express.Router();

router.get("/:trajetId", getArretsByTrajet);

export default router;
