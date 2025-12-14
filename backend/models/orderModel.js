const db = require('../config/db');

const Order = {
  create: async (buyerId, artworkId) => {
    const query = `
      INSERT INTO orders (buyer_id, artwork_id)
      VALUES ($1, $2)
      RETURNING *;
    `;
    const result = await db.query(query, [buyerId, artworkId]);
    return result.rows[0];
  },

  findByBuyerId: async (buyerId) => {
    const query = `
      SELECT orders.*, artworks.title, artworks.price, artworks.image_url, artworks.id as artwork_id,
             artist.name as artist_name, artist.email as artist_email, artist.payment_details as artist_payment_details
      FROM orders
      JOIN artworks ON orders.artwork_id = artworks.id
      JOIN users as artist ON artworks.artist_id = artist.id
      WHERE orders.buyer_id = $1
      ORDER BY orders.created_at DESC
    `;
    const result = await db.query(query, [buyerId]);
    return result.rows;
  },

  findByArtistId: async (artistId) => {
    const query = `
      SELECT orders.*, artworks.title, artworks.price, artworks.image_url, artworks.id as artwork_id,
             users.name as buyer_name, users.email as buyer_email
      FROM orders
      JOIN artworks ON orders.artwork_id = artworks.id
      JOIN users ON orders.buyer_id = users.id
      WHERE artworks.artist_id = $1
      ORDER BY orders.created_at DESC
    `;
    const result = await db.query(query, [artistId]);
    return result.rows;
  },

  findById: async (id) => {
    const query = 'SELECT * FROM orders WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  },

  updateStatus: async (id, status) => {
    const query = `
      UPDATE orders 
      SET status = $1
      WHERE id = $2
      RETURNING *;
    `;
    const result = await db.query(query, [status, id]);
    return result.rows[0];
  }
};

module.exports = Order;
