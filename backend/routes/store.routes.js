const express = require("express");
const router = express.Router();

const { getStores, getStoreById, submitRating, updateRating } = require("../controllers/store.controller");
const { authenticateToken } = require("../middleware/auth");
const { validateRating } = require("../middleware/validate");

// All store routes require authentication
router.use(authenticateToken);

// GET /api/stores — List all stores (search by name/address)
router.get("/", getStores);

// GET /api/stores/:id — Store details + user's own rating
router.get("/:id", getStoreById);

// ───── Rating Routes ─────

// POST /api/stores/:id/rating — Submit rating (1–5), prevent duplicates
router.post("/:id/rating", validateRating, submitRating);

// PUT /api/stores/:id/rating — Modify existing rating
router.put("/:id/rating", validateRating, updateRating);

module.exports = router;
