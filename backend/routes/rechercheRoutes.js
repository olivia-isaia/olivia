// routes/rechercheRoutes.js
import express from "express";
import { chercherItineraire, chercherItineraireGet } from "../controllers/rechercheController.js";

const router = express.Router();

router.post("/", chercherItineraire);
router.get("/", chercherItineraireGet); // test via navigateur

export default router;