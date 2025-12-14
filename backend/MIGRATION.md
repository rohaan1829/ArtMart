# Database Migration Guide

## Running Migrations on Neon PostgreSQL

This guide will help you run the database schema on your Neon PostgreSQL database.

## Prerequisites

1. Your Neon database is created and running
2. Your `.env` file contains the Neon connection string:
   ```env
   DATABASE_URL=postgresql://username:password@host.neon.tech/dbname?sslmode=require
   ```

## Method 1: Using the Migration Script (Recommended)

### Step 1: Navigate to backend directory
```bash
cd backend
```

### Step 2: Run the migration script
```bash
npm run migrate
```

Or directly:
```bash
node migrate.js
```

The script will:
- ✅ Connect to your Neon database
- ✅ Read the schema.sql file
- ✅ Execute all SQL statements
- ✅ Verify tables were created
- ✅ Show you a summary

## Method 2: Using Neon SQL Editor

1. Go to your Neon dashboard
2. Open the SQL Editor
3. Copy the contents of `backend/seed/schema.sql`
4. Paste and run in the SQL Editor

## Method 3: Using psql Command Line

If you have psql installed and Neon connection string:

```bash
# On Windows (PowerShell)
$env:PGPASSWORD="your_password"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" "your_neon_connection_string" -f backend/seed/schema.sql

# On Linux/Mac
psql "your_neon_connection_string" -f backend/seed/schema.sql
```

## What the Migration Does

The migration script will:
1. Drop existing tables (if they exist) - `reviews`, `orders`, `artworks`, `users`
2. Create all tables with proper structure:
   - `users` - User accounts (artists and buyers)
   - `artworks` - Artwork listings
   - `orders` - Purchase orders
   - `reviews` - Artwork reviews

## Troubleshooting

### Connection Error
- Verify your `DATABASE_URL` in `.env` is correct
- Check that your Neon database is running
- Ensure SSL is enabled (the script handles this automatically)

### Permission Error
- Make sure your Neon user has CREATE TABLE permissions
- Check that you're using the correct database

### Table Already Exists
- The script will drop existing tables first
- If you get errors, you can manually drop tables in Neon SQL Editor

## Verifying Migration

After running the migration, verify tables exist:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

You should see:
- users
- artworks
- orders
- reviews

## Notes

- The migration script automatically handles SSL for Neon
- It will skip "table does not exist" errors for DROP statements
- All tables are created with proper foreign key relationships
- The `payment_details` column is included in the users table

