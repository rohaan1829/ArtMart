const bcrypt = require('bcrypt');
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Configure database connection with SSL for Neon
const poolConfig = {
  connectionString: process.env.DATABASE_URL,
};

// Enable SSL for Neon and other cloud databases
if (process.env.DATABASE_URL && process.env.DATABASE_URL.includes('neon.tech')) {
  poolConfig.ssl = {
    rejectUnauthorized: false
  };
} else if (process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost')) {
  poolConfig.ssl = {
    rejectUnauthorized: false
  };
}

const pool = new Pool(poolConfig);

async function seedDatabase() {
  let client;
  
  try {
    console.log('🔄 Connecting to database...');
    client = await pool.connect();
    console.log('✅ Connected to database successfully\n');

    // Hash passwords
    console.log('🔐 Hashing passwords...');
    const artistPassword = await bcrypt.hash('Password123', 10);
    const buyerPassword = await bcrypt.hash('Password123', 10);
    console.log('✅ Passwords hashed\n');

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await client.query('DELETE FROM reviews');
    await client.query('DELETE FROM orders');
    await client.query('DELETE FROM artworks');
    await client.query('DELETE FROM users');
    console.log('✅ Existing data cleared\n');

    // Insert users
    console.log('👥 Inserting users...');
    const artistResult = await client.query(
      `INSERT INTO users (name, email, password, role, payment_details) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id`,
      ['John Artist', 'artist@example.com', artistPassword, 'artist', '0300-1234567']
    );
    const artistId = artistResult.rows[0].id;

    const buyerResult = await client.query(
      `INSERT INTO users (name, email, password, role) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id`,
      ['Jane Buyer', 'buyer@example.com', buyerPassword, 'buyer']
    );
    const buyerId = buyerResult.rows[0].id;
    console.log('✅ Users inserted\n');

    // Insert artworks
    console.log('🎨 Inserting artworks...');
    const artworks = [
      {
        title: 'Sunset Over Mountains',
        description: 'A breathtaking view of mountains during sunset with vibrant colors painting the sky.',
        price: 250.00,
        image_url: '/uploads/default-artwork-1.jpg',
        artist_id: artistId
      },
      {
        title: 'Abstract Expression',
        description: 'A modern abstract piece that captures emotions through bold colors and dynamic shapes.',
        price: 180.50,
        image_url: '/uploads/default-artwork-2.jpg',
        artist_id: artistId
      },
      {
        title: 'City Lights',
        description: 'An urban landscape showing the beauty of city lights at night.',
        price: 320.00,
        image_url: '/uploads/default-artwork-3.jpg',
        artist_id: artistId
      },
      {
        title: 'Nature\'s Harmony',
        description: 'A peaceful scene of nature showing the harmony between trees, water, and sky.',
        price: 195.75,
        image_url: '/uploads/default-artwork-4.jpg',
        artist_id: artistId
      },
      {
        title: 'Ocean Waves',
        description: 'Powerful ocean waves crashing against the shore, captured in stunning detail.',
        price: 275.00,
        image_url: '/uploads/default-artwork-5.jpg',
        artist_id: artistId
      }
    ];

    const artworkIds = [];
    for (const artwork of artworks) {
      const result = await client.query(
        `INSERT INTO artworks (title, description, price, image_url, artist_id) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING id`,
        [artwork.title, artwork.description, artwork.price, artwork.image_url, artwork.artist_id]
      );
      artworkIds.push(result.rows[0].id);
    }
    console.log('✅ Artworks inserted\n');

    // Insert orders
    console.log('📦 Inserting orders...');
    await client.query(
      `INSERT INTO orders (buyer_id, artwork_id, status) 
       VALUES ($1, $2, $3)`,
      [buyerId, artworkIds[0], 'completed']
    );
    await client.query(
      `INSERT INTO orders (buyer_id, artwork_id, status) 
       VALUES ($1, $2, $3)`,
      [buyerId, artworkIds[1], 'paid']
    );
    await client.query(
      `INSERT INTO orders (buyer_id, artwork_id, status) 
       VALUES ($1, $2, $3)`,
      [buyerId, artworkIds[2], 'pending']
    );
    console.log('✅ Orders inserted\n');

    // Insert reviews
    console.log('⭐ Inserting reviews...');
    await client.query(
      `INSERT INTO reviews (artwork_id, reviewer_id, rating, comment) 
       VALUES ($1, $2, $3, $4)`,
      [artworkIds[0], buyerId, 5, 'Absolutely stunning! The colors are vibrant and the composition is perfect.']
    );
    await client.query(
      `INSERT INTO reviews (artwork_id, reviewer_id, rating, comment) 
       VALUES ($1, $2, $3, $4)`,
      [artworkIds[1], buyerId, 4, 'Great piece! Really captures the essence of modern art.']
    );
    console.log('✅ Reviews inserted\n');

    // Summary
    console.log('📊 Database Seeding Summary:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`✅ Users: 2 (1 Artist, 1 Buyer)`);
    console.log(`✅ Artworks: ${artworks.length}`);
    console.log(`✅ Orders: 3`);
    console.log(`✅ Reviews: 2`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    console.log('🔑 Test Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Artist Account:');
    console.log('  Email: artist@example.com');
    console.log('  Password: Password123');
    console.log('  JazzCash: 0300-1234567');
    console.log('');
    console.log('Buyer Account:');
    console.log('  Email: buyer@example.com');
    console.log('  Password: Password123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    console.log('✅ Database seeding completed successfully!');

  } catch (err) {
    console.error('\n❌ Seeding failed!');
    console.error('Error:', err.message);
    console.error('\nFull error:', err);
    process.exit(1);
  } finally {
    if (client) {
      client.release();
    }
    await pool.end();
    console.log('\n🔌 Database connection closed.');
  }
}

// Run seeding
console.log('🌱 Starting database seeding...\n');
seedDatabase();

