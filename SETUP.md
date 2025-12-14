# Quick Setup Guide for New Laptop

## Step-by-Step Setup

### 1. Install Prerequisites

**Node.js:**
- Download from: https://nodejs.org/
- Install the LTS version
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

**PostgreSQL:**
- Download from: https://www.postgresql.org/download/
- Install and remember the password you set for `postgres` user
- Verify installation:
  ```bash
  psql --version
  ```

### 2. Clone/Download Project

If using Git:
```bash
git clone <repository-url>
cd FYP
```

Or download and extract the project folder.

### 3. Database Setup

**Find PostgreSQL Installation:**
- Windows: Usually at `C:\Program Files\PostgreSQL\18\bin\`
- Linux/Mac: Usually in PATH

**Create Database:**
```bash
# Windows PowerShell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE art_marketplace;"

# Or if psql is in PATH
psql -U postgres -c "CREATE DATABASE art_marketplace;"
```

**Run Schema:**
```bash
# Windows PowerShell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d art_marketplace -f backend/seed/schema.sql

# Or if psql is in PATH
psql -U postgres -d art_marketplace -f backend/seed/schema.sql
```

### 4. Backend Setup

```bash
cd backend
npm install
```

**Create `.env` file:**
Create `backend/.env` with:
```env
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/art_marketplace
JWT_SECRET=supersecretkeychangemeinproduction
```

**Start Backend:**
```bash
npm start
```

### 5. Frontend Setup

**Option 1: Using npx (Recommended - No Installation)**
```bash
# Open new terminal
cd frontend
npx http-server -p 3000 -c-1
```

**Option 2: Install Globally**
```bash
npm install -g http-server
cd frontend
http-server -p 3000 -c-1
```

**Option 3: Using Python (if installed)**
```bash
cd frontend
python -m http.server 3000
```

**Option 4: Using VS Code Live Server**
- Install "Live Server" extension in VS Code
- Right-click on `index.html` → "Open with Live Server"

### 6. Access Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Common Issues

### "psql: command not found"
- Add PostgreSQL bin directory to PATH
- Or use full path: `"C:\Program Files\PostgreSQL\18\bin\psql.exe"`

### "http-server: command not found"
- Use `npx http-server` instead (no installation needed)
- Or install: `npm install -g http-server`

### Port Already in Use
- Change port in command: `-p 3001` instead of `-p 3000`
- Or stop the process using that port

### Database Connection Error
- Check PostgreSQL is running
- Verify password in `.env` file
- Ensure database exists

