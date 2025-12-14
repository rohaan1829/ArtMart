const db = require('../config/db');

const Review = {
  create: async (artworkId, reviewerId, rating, comment) => {
    const query = `
      INSERT INTO reviews (artwork_id, reviewer_id, rating, comment)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const result = await db.query(query, [artworkId, reviewerId, rating, comment]);
    return result.rows[0];
  },

  findByArtworkId: async (artworkId) => {
    const query = `
      SELECT reviews.*, users.name as reviewer_name 
      FROM reviews
      JOIN users ON reviews.reviewer_id = users.id
      WHERE reviews.artwork_id = $1
      ORDER BY created_at DESC
    `;
    const result = await db.query(query, [artworkId]);
    return result.rows;
  }
};

module.exports = Review;
