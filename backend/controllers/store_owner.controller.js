const db = require("../config/db");

// ───── GET /api/store_owner/dashboard ─────
const getDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;

    // Get the store owned by this user
    const storeResult = await db.query(
      "SELECT id, name, email, address FROM stores WHERE owner_id = $1",
      [ownerId]
    );

    if (storeResult.rows.length === 0) {
      return res.status(404).json({ message: "No store found for this owner." });
    }

    const store = storeResult.rows[0];

    // Get average rating and list of users who rated this store
    const ratingsResult = await db.query(
      `SELECT r.rating, r.created_at, r.updated_at,
              u.name as user_name, u.email as user_email
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id = $1
       ORDER BY r.created_at DESC`,
      [store.id]
    );

    // Calculate average rating
    const avgResult = await db.query(
      `SELECT COALESCE(ROUND(AVG(rating), 1), 0) as average_rating,
              COUNT(id) as total_ratings
       FROM ratings WHERE store_id = $1`,
      [store.id]
    );

    res.status(200).json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        average_rating: parseFloat(avgResult.rows[0].average_rating),
        total_ratings: parseInt(avgResult.rows[0].total_ratings),
      },
      ratings: ratingsResult.rows,
    });
  } catch (err) {
    console.error("Owner dashboard error:", err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

module.exports = { getDashboard };
