const { body, param, validationResult } = require("express-validator");

// ───── Handle Validation Errors ─────
// Use this after validation rules to return errors as JSON
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// ───── Signup Validation ─────
const validateSignup = [
  body("name")
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage("Name must be between 20 and 60 characters."),

  body("email")
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email address."),

  body("password")
    .isLength({ min: 8, max: 16 })
    .withMessage("Password must be between 8 and 16 characters.")
    .matches(/[A-Z]/)
    .withMessage("Password must include at least one uppercase letter.")
    .matches(/[!@#$%^&*(),.?":{}|<>]/)
    .withMessage("Password must include at least one special character."),

  body("address")
    .optional()
    .trim()
    .isLength({ max: 400 })
    .withMessage("Address must not exceed 400 characters."),

  handleValidationErrors,
];

// ───── Login Validation ─────
const validateLogin = [
  body("email")
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email address."),

  body("password")
    .notEmpty()
    .withMessage("Password is required."),

  handleValidationErrors,
];

// ───── Password Update Validation ─────
const validatePasswordUpdate = [
  body("oldPassword")
    .notEmpty()
    .withMessage("Current password is required."),

  body("newPassword")
    .isLength({ min: 8, max: 16 })
    .withMessage("New password must be between 8 and 16 characters.")
    .matches(/[A-Z]/)
    .withMessage("New password must include at least one uppercase letter.")
    .matches(/[!@#$%^&*(),.?":{}|<>]/)
    .withMessage("New password must include at least one special character."),

  handleValidationErrors,
];

// ───── Store Creation Validation ─────
const validateStore = [
  body("name")
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage("Store name must be between 20 and 60 characters."),

  body("email")
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email address."),

  body("address")
    .optional()
    .trim()
    .isLength({ max: 400 })
    .withMessage("Address must not exceed 400 characters."),

  handleValidationErrors,
];

// ───── Rating Validation ─────
const validateRating = [
  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be an integer between 1 and 5."),

  handleValidationErrors,
];

// ───── Admin Create User Validation ─────
const validateCreateUser = [
  body("name")
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage("Name must be between 20 and 60 characters."),

  body("email")
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email address."),

  body("password")
    .isLength({ min: 8, max: 16 })
    .withMessage("Password must be between 8 and 16 characters.")
    .matches(/[A-Z]/)
    .withMessage("Password must include at least one uppercase letter.")
    .matches(/[!@#$%^&*(),.?":{}|<>]/)
    .withMessage("Password must include at least one special character."),

  body("address")
    .optional()
    .trim()
    .isLength({ max: 400 })
    .withMessage("Address must not exceed 400 characters."),

  body("role")
    .isIn(["admin", "user", "store_owner"])
    .withMessage("Role must be admin, user, or store_owner."),

  handleValidationErrors,
];

module.exports = {
  validateSignup,
  validateLogin,
  validatePasswordUpdate,
  validateStore,
  validateRating,
  validateCreateUser,
};
