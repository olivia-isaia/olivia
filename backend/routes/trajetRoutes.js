import express from "express";
import { getAllTrajets } from "../controllers/trajetController.js";

const router = express.Router();

router.get("/", getAllTrajets);

export default router;
