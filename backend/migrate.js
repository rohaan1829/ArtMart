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

async function runMigration() {
  let client;
  
  try {
    console.log('🔄 Connecting to database...');
    client = await pool.connect();
    console.log('✅ Connected to database successfully\n');

    // Read schema file
    const schemaPath = path.join(__dirname, 'seed', 'schema.sql');
    console.log('📄 Reading schema file...');
    
    if (!fs.existsSync(schemaPath)) {
      throw new Error(`Schema file not found at: ${schemaPath}`);
    }
    
    const schemaSQL = fs.readFileSync(schemaPath, 'utf8');
    console.log('✅ Schema file loaded\n');

    // Split SQL into individual statements
    const statements = schemaSQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

    console.log(`📝 Executing ${statements.length} SQL statements...\n`);

    // Execute each statement
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      
      // Skip empty statements and comments
      if (!statement || statement.startsWith('--')) {
        continue;
      }

      try {
        await client.query(statement + ';');
        console.log(`✅ Statement ${i + 1}/${statements.length} executed successfully`);
      } catch (err) {
        // Ignore "does not exist" errors for DROP TABLE statements
        if (err.message.includes('does not exist') && statement.toUpperCase().includes('DROP TABLE')) {
          console.log(`⚠️  Statement ${i + 1}/${statements.length}: ${err.message.split('\n')[0]}`);
        } else {
          console.error(`❌ Error in statement ${i + 1}/${statements.length}:`);
          console.error(`   SQL: ${statement.substring(0, 100)}...`);
          console.error(`   Error: ${err.message}`);
          throw err;
        }
      }
    }

    console.log('\n✅ Migration completed successfully!');
    console.log('📊 Database schema has been updated.\n');

    // Verify tables were created
    console.log('🔍 Verifying tables...');
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);

    console.log('\n📋 Created tables:');
    tablesResult.rows.forEach(row => {
      console.log(`   ✓ ${row.table_name}`);
    });

  } catch (err) {
    console.error('\n❌ Migration failed!');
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

// Run migration
console.log('🚀 Starting database migration...\n');
runMigration();

