// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import villeRoutes from "./routes/villeRoutes.js";
import quartierRoutes from "./routes/quartierRoutes.js";
import arretBusRoutes from "./routes/arretBusRoutes.js";
import busRoutes from "./routes/busRoutes.js";
import trajetRoutes from "./routes/trajetRoutes.js";
import arretTrajetRoutes from "./routes/arretTrajetRoutes.js";
import itineraireRoutes from "./routes/itineraireRoutes.js";
import utilisateurRoutes from "./routes/utilisateurRoutes.js";
import contributionRoutes from "./routes/contributionRoutes.js";
import historiqueRechercheRoutes from "./routes/historiqueRechercheRoutes.js";
import rechercheRoutes from "./routes/rechercheRoutes.js";

dotenv.config();

const app = express();

// CORS ouvert pour debug. Quand tout marche, on pourra remettre une whitelist.
app.use(cors());
app.use(express.json());

// Healthcheck
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Test racine
app.get("/", (_req, res) => res.send("🚍 API Bus Project is running!"));

// Routes
app.use("/api/auth", utilisateurRoutes);
app.use("/api/villes", villeRoutes);
app.use("/api/quartiers", quartierRoutes);
app.use("/api/arrets", arretBusRoutes);
app.use("/api/bus", busRoutes);
app.use("/api/trajets", trajetRoutes);
app.use("/api/arretTrajet", arretTrajetRoutes);
app.use("/api/itineraire", itineraireRoutes);
app.use("/api/contributions", contributionRoutes);
app.use("/api/historique", historiqueRechercheRoutes);
app.use("/api/recherche", rechercheRoutes);

const PORT = process.env.PORT || 4000;
// Option A: 127.0.0.1 (même machine, Chrome)
// Option B si WSL/Docker: "0.0.0.0" et tu appelles 127.0.0.1 côté Chrome
app.listen(PORT, "127.0.0.1", () =>
  console.log(`🚍 Serveur Bus API actif sur http://127.0.0.1:${PORT}`)
);