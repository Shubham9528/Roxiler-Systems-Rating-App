const db = require("../config/db");

// ───── GET /api/stores ─────
const getStores = async (req, res) => {
  try {
    const { search } = req.query;

    let query = `
      SELECT s.id, s.name, s.address, 
             COALESCE(ROUND(AVG(r.rating), 1), 0) as average_rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE 1=1
    `;
    const values = [];

    if (search) {
      query += ` AND (s.name ILIKE $1 OR s.address ILIKE $1)`;
      values.push(`%${search}%`);
    }

    query += ` GROUP BY s.id ORDER BY s.name ASC`;

    const result = await db.query(query, values);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Get stores error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// ───── GET /api/stores/:id ─────
const getStoreById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id; // From authenticateToken middleware

    // Get store details with overall average rating
    const storeQuery = `
      SELECT s.id, s.name, s.address, s.email,
             COALESCE(ROUND(AVG(r.rating), 1), 0) as average_rating,
             COUNT(r.id) as total_ratings
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.id = $1
      GROUP BY s.id
    `;
    const storeResult = await db.query(storeQuery, [id]);

    if (storeResult.rows.length === 0) {
      return res.status(404).json({ message: "Store not found." });
    }

    const store = storeResult.rows[0];

    // Get the current user's rating for this store
    const userRatingQuery = `
      SELECT rating FROM ratings WHERE store_id = $1 AND user_id = $2
    `;
    const userRatingResult = await db.query(userRatingQuery, [id, userId]);

    store.user_rating = userRatingResult.rows.length > 0 ? userRatingResult.rows[0].rating : null;

    res.status(200).json(store);
  } catch (err) {
    console.error("Get store by id error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// ───── POST /api/stores/:id/rating ─────
const submitRating = async (req, res) => {
  try {
    const storeId = req.params.id;
    const userId = req.user.id;
    const { rating } = req.body;

    // Check if store exists
    const storeCheck = await db.query("SELECT id FROM stores WHERE id = $1", [storeId]);
    if (storeCheck.rows.length === 0) {
      return res.status(404).json({ message: "Store not found." });
    }

    // Check if user has already rated this store
    const existingRating = await db.query(
      "SELECT id FROM ratings WHERE user_id = $1 AND store_id = $2",
      [userId, storeId]
    );
    if (existingRating.rows.length > 0) {
      return res.status(409).json({ message: "You have already rated this store. Use PUT to modify." });
    }

    const result = await db.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, store_id, rating, created_at`,
      [userId, storeId, rating]
    );

    res.status(201).json({
      message: "Rating submitted successfully.",
      rating: result.rows[0],
    });
  } catch (err) {
    console.error("Submit rating error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// ───── PUT /api/stores/:id/rating ─────
const updateRating = async (req, res) => {
  try {
    const storeId = req.params.id;
    const userId = req.user.id;
    const { rating } = req.body;

    // Check if the user has an existing rating for this store
    const existingRating = await db.query(
      "SELECT id FROM ratings WHERE user_id = $1 AND store_id = $2",
      [userId, storeId]
    );
    if (existingRating.rows.length === 0) {
      return res.status(404).json({ message: "No existing rating found. Use POST to submit a new one." });
    }

    const result = await db.query(
      `UPDATE ratings SET rating = $1, updated_at = NOW()
       WHERE user_id = $2 AND store_id = $3
       RETURNING id, user_id, store_id, rating, updated_at`,
      [rating, userId, storeId]
    );

    res.status(200).json({
      message: "Rating updated successfully.",
      rating: result.rows[0],
    });
  } catch (err) {
    console.error("Update rating error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

module.exports = { getStores, getStoreById, submitRating, updateRating };
