const db = require("../config/db");
const bcrypt = require("bcryptjs");

// ───── GET /api/admin/dashboard ─────
// Get total counts for users, stores, and ratings
const getDashboardStats = async (req, res) => {
  try {
    // Run all 3 count queries in parallel
    const [usersCount, storesCount, ratingsCount] = await Promise.all([
      db.query("SELECT COUNT(*) FROM users"),
      db.query("SELECT COUNT(*) FROM stores"),
      db.query("SELECT COUNT(*) FROM ratings"),
    ]);

    res.status(200).json({
      totalUsers: parseInt(usersCount.rows[0].count),
      totalStores: parseInt(storesCount.rows[0].count),
      totalRatings: parseInt(ratingsCount.rows[0].count),
    });
  } catch (err) {
    console.error("Admin dashboard error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// ───── POST /api/admin/users ─────
const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    const existingUser = await db.query("SELECT id FROM users WHERE email = $1", [email]);
    if (existingUser.rows.length > 0) {
      return res.status(409).json({ message: "Email is already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, email, role, address, created_at`,
      [name, email, hashedPassword, address, role]
    );

    res.status(201).json({
      message: "User created successfully.",
      user: result.rows[0],
    });
  } catch (err) {
    console.error("Admin create user error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// ───── GET /api/admin/users ─────
const getUsers = async (req, res) => {
  try {
    const { search, role, sortBy, order } = req.query;

    let query = "SELECT id, name, email, address, role, created_at FROM users WHERE 1=1";
    const values = [];
    let valueIndex = 1;

    if (search) {
      query += ` AND (name ILIKE $${valueIndex} OR email ILIKE $${valueIndex} OR address ILIKE $${valueIndex})`;
      values.push(`%${search}%`);
      valueIndex++;
    }

    if (role) {
      query += ` AND role = $${valueIndex}`;
      values.push(role);
      valueIndex++;
    }

    const validSortColumns = ['name', 'email', 'address', 'role', 'created_at'];
    const sortColumn = validSortColumns.includes(sortBy) ? sortBy : 'created_at';
    const sortOrder = order === 'asc' ? 'ASC' : 'DESC';

    query += ` ORDER BY ${sortColumn} ${sortOrder}`;

    const result = await db.query(query, values);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Admin get users error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// ───── GET /api/admin/users/:id ─────
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const userResult = await db.query(
      "SELECT id, name, email, address, role, created_at FROM users WHERE id = $1",
      [id]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    const user = userResult.rows[0];

    // If user is a store_owner, fetch their store details and average rating
    if (user.role === "store_owner") {
      const storeResult = await db.query(
        `SELECT s.id, s.name, s.address, 
                COALESCE(ROUND(AVG(r.rating), 1), 0) as average_rating,
                COUNT(r.id) as total_ratings
         FROM stores s
         LEFT JOIN ratings r ON s.id = r.store_id
         WHERE s.owner_id = $1
         GROUP BY s.id`,
        [id]
      );
      user.store = storeResult.rows[0] || null;
    }

    res.status(200).json(user);
  } catch (err) {
    console.error("Admin get user by id error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// ───── POST /api/admin/stores ─────
const createStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    // Check if store email exists
    const existingStore = await db.query("SELECT id FROM stores WHERE email = $1", [email]);
    if (existingStore.rows.length > 0) {
      return res.status(409).json({ message: "Store email is already registered." });
    }

    // Verify owner exists and is a store_owner
    if (owner_id) {
      const ownerResult = await db.query("SELECT role FROM users WHERE id = $1", [owner_id]);
      if (ownerResult.rows.length === 0) {
        return res.status(404).json({ message: "Owner not found." });
      }
      if (ownerResult.rows[0].role !== "store_owner") {
        return res.status(400).json({ message: "Assigned user is not a store_owner." });
      }
    }

    const result = await db.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, address, owner_id, created_at`,
      [name, email, address, owner_id || null]
    );

    res.status(201).json({
      message: "Store created successfully.",
      store: result.rows[0],
    });
  } catch (err) {
    console.error("Admin create store error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// ───── GET /api/admin/stores ─────
const getStores = async (req, res) => {
  try {
    const { search, sortBy, order } = req.query;

    let query = `
      SELECT s.id, s.name, s.email, s.address, s.created_at, 
             u.name as owner_name, u.email as owner_email,
             COALESCE(ROUND(AVG(r.rating), 1), 0) as average_rating,
             COUNT(r.id) as total_ratings
      FROM stores s
      LEFT JOIN users u ON s.owner_id = u.id
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE 1=1
    `;
    
    const values = [];
    let valueIndex = 1;

    if (search) {
      query += ` AND (s.name ILIKE $${valueIndex} OR s.email ILIKE $${valueIndex} OR s.address ILIKE $${valueIndex})`;
      values.push(`%${search}%`);
      valueIndex++;
    }

    query += ` GROUP BY s.id, u.name, u.email`;

    const validSortColumns = ['name', 'email', 'address', 'average_rating', 'total_ratings', 'created_at'];
    const sortColumn = validSortColumns.includes(sortBy) ? sortBy : 'created_at';
    const sortOrder = order === 'asc' ? 'ASC' : 'DESC';

    query += ` ORDER BY ${sortColumn} ${sortOrder}`;

    const result = await db.query(query, values);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Admin get stores error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

module.exports = { getDashboardStats, createUser, getUsers, getUserById, createStore, getStores };
