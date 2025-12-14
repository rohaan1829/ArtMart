# Quick Start Guide

## For New Laptop Setup

### Step 1: Install Node.js
Download and install from: https://nodejs.org/

### Step 2: Install PostgreSQL
Download and install from: https://www.postgresql.org/download/
Remember the password you set during installation.

### Step 3: Setup Database

**Create Database:**
```bash
# Windows (PowerShell)
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE art_marketplace;"

# If psql is in PATH
psql -U postgres -c "CREATE DATABASE art_marketplace;"
```

**Run Schema:**
```bash
# Windows (PowerShell)
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d art_marketplace -f backend/seed/schema.sql

# If psql is in PATH
psql -U postgres -d art_marketplace -f backend/seed/schema.sql
```

### Step 4: Setup Backend

```bash
cd backend
npm install
```

**Create `backend/.env` file:**
```env
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/art_marketplace
JWT_SECRET=supersecretkeychangemeinproduction
```

**Start Backend:**
```bash
npm start
```

### Step 5: Setup Frontend (IMPORTANT - Fix for "unknown command serve")

**You have 3 options:**

#### Option 1: Use npx (NO INSTALLATION NEEDED) ✅ RECOMMENDED
```bash
# Open NEW terminal window
cd frontend
npx http-server -p 3000 -c-1
```

#### Option 2: Install http-server globally
```bash
npm install -g http-server
cd frontend
http-server -p 3000 -c-1
```

#### Option 3: Use Python (if you have Python installed)
```bash
cd frontend
python -m http.server 3000
```

### Step 6: Access Application

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

## Troubleshooting "unknown command serve"

If you see "unknown command serve", it means `http-server` is not installed. 

**Solution:** Use `npx` instead (no installation needed):
```bash
cd frontend
npx http-server -p 3000 -c-1
```

The `npx` command will automatically download and run `http-server` without installing it globally.

