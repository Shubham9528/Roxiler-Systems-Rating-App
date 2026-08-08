const express = require("express");
const router = express.Router();

const { getDashboard } = require("../controllers/store_owner.controller");
const { authenticateToken, authorizeRoles } = require("../middleware/auth");

// All store_owner routes require authentication + store_owner role
router.use(authenticateToken);
router.use(authorizeRoles("store_owner"));

// GET /api/store_owner/dashboard — Avg rating + list of users who rated
router.get("/dashboard", getDashboard);

module.exports = router;
