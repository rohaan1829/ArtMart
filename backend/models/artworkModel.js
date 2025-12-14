const db = require('../config/db');

const Artwork = {
  create: async (title, description, price, imageUrl, artistId) => {
    const query = `
      INSERT INTO artworks (title, description, price, image_url, artist_id)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
    const result = await db.query(query, [title, description, price, imageUrl, artistId]);
    return result.rows[0];
  },

  findAll: async () => {
    const query = `
      SELECT artworks.*, users.name as artist_name 
      FROM artworks 
      JOIN users ON artworks.artist_id = users.id
      ORDER BY created_at DESC
    `;
    const result = await db.query(query);
    return result.rows;
  },

  findById: async (id) => {
    const query = `
      SELECT artworks.*, users.name as artist_name, users.payment_details as artist_payment_details
      FROM artworks 
      JOIN users ON artworks.artist_id = users.id
      WHERE artworks.id = $1
    `;
    const result = await db.query(query, [id]);
    return result.rows[0];
  },

  update: async (id, title, description, price) => {
    const query = `
      UPDATE artworks 
      SET title = $1, description = $2, price = $3
      WHERE id = $4
      RETURNING *;
    `;
    const result = await db.query(query, [title, description, price, id]);
    return result.rows[0];
  },

  delete: async (id) => {
    const query = 'DELETE FROM artworks WHERE id = $1 RETURNING *';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }
};

module.exports = Artwork;
