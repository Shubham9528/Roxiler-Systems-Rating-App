const express = require("express");
const router = express.Router();

const { getDashboardStats, createUser, getUsers, getUserById, createStore, getStores } = require("../controllers/admin.controller");
const { authenticateToken, authorizeRoles } = require("../middleware/auth");
const { validateCreateUser, validateStore } = require("../middleware/validate");

// All admin routes must be protected and restricted to 'admin' role
router.use(authenticateToken);
router.use(authorizeRoles("admin"));

// GET /api/admin/dashboard — Get total users, stores, ratings
router.get("/dashboard", getDashboardStats);

// ───── User Management ─────

// POST /api/admin/users — Create user (any role)
router.post("/users", validateCreateUser, createUser);

// GET /api/admin/users — List users with filter/sort
router.get("/users", getUsers);

// GET /api/admin/users/:id — Single user details (+ store rating if store_owner)
router.get("/users/:id", getUserById);

// ───── Store Management ─────

// POST /api/admin/stores — Create store + assign owner_id
router.post("/stores", validateStore, createStore);

// GET /api/admin/stores — List stores with avg rating
router.get("/stores", getStores);

module.exports = router;
