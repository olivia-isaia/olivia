const express = require("express");
const router = express.Router();
const { getStatistiques, createStatistique } = require("../controllers/statistiqueController");

router.get("/", getStatistiques);
router.post("/", createStatistique);

module.exports = router;
