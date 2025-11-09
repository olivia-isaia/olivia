// routes/busRoutes.js
import express from "express";
import { listBusesForHome, getBusDetails } from "../controllers/busController.js";
const router = express.Router();

router.get("/", listBusesForHome);
router.get("/:id", getBusDetails);

export default router;