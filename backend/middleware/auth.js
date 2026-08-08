const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

// ───── Verify JWT Token ─────
// Extracts token from Authorization header, verifies it,
// and attaches user info (id, email, role) to req.user
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

  if (!token) {
    return res
      .status(401)
      .json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, email, role }
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token." });
  }
};

// ───── Role-Based Authorization ─────
// Usage: authorizeRoles('admin', 'store_owner')
// Must be used AFTER authenticateToken
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required." });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message:
          "Access denied. You do not have permission to access this resource.",
      });
    }

    next();
  };
};

module.exports = { authenticateToken, authorizeRoles };
