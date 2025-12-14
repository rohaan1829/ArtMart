const db = require('../config/db');

const User = {
  create: async (name, email, passwordHash, role, paymentDetails = null) => {
    const query = `
      INSERT INTO users (name, email, password, role, payment_details)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, name, email, role, payment_details, created_at;
    `;
    const result = await db.query(query, [name, email, passwordHash, role, paymentDetails]);
    return result.rows[0];
  },

  findByEmail: async (email) => {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await db.query(query, [email]);
    return result.rows[0];
  },

  findById: async (id) => {
    const query = 'SELECT id, name, email, role, payment_details, created_at FROM users WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }
};

module.exports = User;
