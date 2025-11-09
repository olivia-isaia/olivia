import express from "express";
import {
  createItineraire,
  getItinerairesByUser,
  chercherItineraire, // <-- ajouter ici
} from "../controllers/itineraireController.js";

const router = express.Router();

router.post("/", createItineraire);
router.get("/user/:userId", getItinerairesByUser);
router.post("/recherche", chercherItineraire);

export default router;
