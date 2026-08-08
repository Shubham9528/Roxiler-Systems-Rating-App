const { Pool } = require("pg");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const db = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT) || 5432,
});

const seed = async () => {
  try {
    console.log("🌱 Running seed script...");

    // ───── Step 1: Run init.sql to create tables ─────
    const sql = fs.readFileSync(
      path.join(__dirname, "config", "init.sql"),
      "utf8"
    );
    await db.query(sql);
    console.log("✅ Tables created (or already exist).");

    // ───── Step 2: Insert default admin ─────
    const adminEmail = "admin@roxiler.com";
    const adminName = "Roxiler System Administrator";
    const adminPassword = "Admin@123";
    const adminAddress = "Roxiler Systems, Mumbai, India";

    // Check if admin already exists
    const existing = await db.query(
      "SELECT id FROM users WHERE email = $1",
      [adminEmail]
    );

    if (existing.rows.length > 0) {
      console.log("ℹ️  Admin user already exists. Skipping.");
    } else {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await db.query(
        `INSERT INTO users (name, email, password, address, role)
         VALUES ($1, $2, $3, $4, 'admin')`,
        [adminName, adminEmail, hashedPassword, adminAddress]
      );
      console.log("✅ Default admin created:");
      console.log("   Email   : admin@roxiler.com");
      console.log("   Password: Admin@123");
    }

    console.log("\n🎉 Seed completed successfully!");
  } catch (err) {
    console.error("❌ Seed error:", err.message);
  } finally {
    await db.end();
  }
};

seed();
