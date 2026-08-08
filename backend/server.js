const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const db = require("./config/db");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ───── Middleware ─────
app.use(cors());
app.use(express.json());

// ───── Routes ─────
const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");
const storeRoutes = require("./routes/store.routes");
const storeOwnerRoutes = require("./routes/store_owner.routes");

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/store_owner", storeOwnerRoutes);

// ───── Test Route ─────
app.get("/", (req, res) => {
  res.json({ message: "🚀 Roxiler Store Rating API is running!" });
});

// ───── Start Server ─────
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
