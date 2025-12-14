const { Pool } = require('pg');
require('dotenv').config();

// Configure pool with SSL for Neon (and other cloud databases)
const poolConfig = {
  connectionString: process.env.DATABASE_URL,
};

// Enable SSL for Neon and other cloud databases
// Neon requires SSL connections
if (process.env.DATABASE_URL && process.env.DATABASE_URL.includes('neon.tech')) {
  poolConfig.ssl = {
    rejectUnauthorized: false // Neon uses SSL certificates
  };
} else if (process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost')) {
  // For other cloud databases, enable SSL
  poolConfig.ssl = {
    rejectUnauthorized: false
  };
}

const pool = new Pool(poolConfig);

// Test connection on startup
pool.on('connect', () => {
  console.log('Database connected successfully');
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};
