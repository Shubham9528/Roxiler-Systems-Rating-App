const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  updatePassword,
} = require("../controllers/auth.controller");
const {
  validateSignup,
  validateLogin,
  validatePasswordUpdate,
} = require("../middleware/validate");

const { authenticateToken } = require("../middleware/auth");

router.post("/signup", validateSignup, signup);

router.post("/login", validateLogin, login);

router.put(
  "/password",
  authenticateToken,
  validatePasswordUpdate,
  updatePassword,
);

module.exports = router;
