# Art Marketplace Platform

A full-stack application for artists to sell their artworks and buyers to purchase them.

## Features
- **Authentication**: Register/Login for Artists and Buyers (JWT)
- **Artworks**: Artists can upload artwork; Buyers can view and purchase
- **Orders**: Complete order management system with payment tracking
- **Reviews**: Buyers can leave reviews on artworks
- **Role-based Dashboard**: Different views for Artists and Buyers
- **Payment System**: Individual JazzCash accounts for each artist

## Tech Stack
- **Frontend**: HTML5, CSS3, Bootstrap 5, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **Images**: Local uploads (Multer)

## Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm (comes with Node.js)

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd FYP
```

### 2. Database Setup

1. **Install PostgreSQL** (if not already installed)
   - Download from: https://www.postgresql.org/download/
   - During installation, remember the password you set for the `postgres` user

2. **Create the Database**
   ```bash
   # On Windows (PowerShell)
   & "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE art_marketplace;"
   
   # On Linux/Mac
   psql -U postgres -c "CREATE DATABASE art_marketplace;"
   ```

3. **Run the Schema**
   ```bash
   # On Windows (PowerShell)
   & "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d art_marketplace -f backend/seed/schema.sql
   
   # On Linux/Mac
   psql -U postgres -d art_marketplace -f backend/seed/schema.sql
   ```

### 3. Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   Create a file named `.env` in the `backend` folder with the following content:
   ```env
   PORT=5000
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/art_marketplace
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   ```
   
   **Important**: Replace `YOUR_PASSWORD` with your actual PostgreSQL password.

4. **Start the backend server**
   ```bash
   npm start
   ```
   
   The server will run on `http://localhost:5000`

### 4. Frontend Setup

**⚠️ IMPORTANT:** The frontend MUST be run through a web server. Do NOT just open `index.html` in a browser.

1. **Open a new terminal** (keep backend running)

2. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

3. **Start the frontend server** (Choose ONE option):

   **Option 1: Using npx (RECOMMENDED - No installation needed) ✅**
   ```bash
   npx http-server -p 3000 -c-1
   ```
   This will automatically download and run http-server without installing anything.

   **Option 2: Install http-server globally**
   ```bash
   npm install -g http-server
   http-server -p 3000 -c-1
   ```

   **Option 3: Using Python (if you have Python installed)**
   ```bash
   python -m http.server 3000
   ```

   **Option 4: Using VS Code Live Server**
   - Install "Live Server" extension in VS Code
   - Right-click on `frontend/index.html` → "Open with Live Server"
   
   The frontend will run on `http://localhost:3000`

### 5. Access the Application

- **Frontend**: Open your browser and go to `http://localhost:3000`
- **Backend API**: `http://localhost:5000`

## Project Structure

```
FYP/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth and upload middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── seed/           # Database schema and seed data
│   ├── uploads/        # User uploaded images
│   ├── app.js          # Express app setup
│   ├── server.js       # Server entry point
│   └── package.json    # Backend dependencies
├── frontend/
│   ├── css/           # Stylesheets
│   ├── js/            # JavaScript files
│   ├── images/       # Logo and images
│   ├── *.html        # HTML pages
│   └── index.html    # Homepage
└── README.md         # This file
```

## Usage

### For Artists:
1. Register with role "Artist"
2. Enter your JazzCash account number during registration
3. Upload artworks from the Dashboard
4. View and manage orders from the "Orders" link in navbar
5. Confirm payments and mark orders as delivered

### For Buyers:
1. Register with role "Buyer"
2. Browse artworks on the homepage
3. Click "View Details" to see artwork information
4. Click "Buy Now" to place an order
5. Make payment via JazzCash to the artist's account
6. View your orders in the Dashboard

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Artworks
- `GET /api/artworks` - Get all artworks
- `GET /api/artworks/:id` - Get artwork by ID
- `POST /api/artworks` - Create artwork (Artist only)
- `DELETE /api/artworks/:id` - Delete artwork (Artist only)

### Orders
- `POST /api/orders` - Create order (Buyer only)
- `GET /api/orders` - Get my orders (Buyer/Artist)
- `GET /api/orders/artist` - Get artist orders (Artist only)
- `PATCH /api/orders/:id/status` - Update order status (Artist only)

### Reviews
- `GET /api/reviews/:artworkId` - Get reviews for artwork
- `POST /api/reviews` - Create review (Buyer only)

## Troubleshooting

### Backend Issues

**Database Connection Error:**
- Check PostgreSQL is running
- Verify password in `.env` file matches your PostgreSQL password
- Ensure database `art_marketplace` exists

**Port Already in Use:**
- Change `PORT` in `.env` file
- Or stop the process using port 5000

### Frontend Issues

**"unknown command serve" or "http-server not found":**
```bash
# ✅ BEST SOLUTION: Use npx (no installation needed)
cd frontend
npx http-server -p 3000 -c-1

# Alternative: Install http-server globally
npm install -g http-server
cd frontend
http-server -p 3000 -c-1
```

**Note:** The `npx` command is the easiest solution - it doesn't require any installation and works immediately.

**Port 3000 Already in Use:**
- Change port: `http-server -p 3001 -c-1`
- Update `API_URL` in `frontend/js/main.js` if needed

**Images Not Loading:**
- Ensure backend server is running
- Check `backend/uploads/` folder exists
- Verify image URLs in artwork data

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
- Use any static file server
- Recommended: `http-server`, `live-server`, or VS Code Live Server extension

## Environment Variables

### Backend `.env` file:
```env
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/art_marketplace
JWT_SECRET=your_secret_key_here
```

## License

This project is for educational purposes.

