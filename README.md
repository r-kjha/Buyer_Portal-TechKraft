# 🏠 Buyer Portal - Full Stack Application

A modern, full-stack buyer portal application with user authentication and a favorites management system. Built with **Node.js/Express** backend, **MySQL** database, and **HTML/Bootstrap** frontend.

## 🚀 Live Demo

**[https://buyer.rkjha.com.np/](https://buyer.rkjha.com.np/)**

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Example Flows](#example-flows)
- [Security Features](#security-features)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

### Authentication
- **User Registration** - Sign up with email and password
- **User Login** - Secure login with JWT tokens
- **Password Hashing** - Uses bcryptjs for secure password storage
- **Token-based Auth** - JWT tokens with 24-hour expiration

### Dashboard
- **User Profile Display** - Shows logged-in user's name, email, and role
- **My Favourites** - View all properties added to favorites
- **Available Properties** - Browse all available properties
- **Add/Remove Favorites** - Like or unlike properties with one click
- **Data Protection** - Users can only see and modify their own favorites

### Properties Management
- **Property Listing** - View all available properties with details
- **Property Information** - Title, location, price, description, and image
- **Favorite Tracking** - Visual indicators for favorited properties

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Relational database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing library
- **CORS** - Cross-origin resource sharing

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling
- **JavaScript (Vanilla)** - Client-side logic
- **Bootstrap 5** - UI framework

---

## 📂 Project Structure

```
buyer-portal/
├── backend/
│   ├── config/
│   │   ├── database.js          # Database connection pool
│   │   └── db-setup.sql         # SQL schema and sample data
│   ├── controllers/
│   │   ├── authController.js    # Register & Login logic
│   │   └── favouritesController.js # Favorites CRUD operations
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT token verification
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   └── favouritesRoutes.js  # Favorites endpoints
│   ├── server.js                # Main Express app
│   ├── package.json             # Dependencies
│   ├── .env                     # Environment variables
│   └── .gitignore               # Git ignore file
│
├── frontend/
│   ├── login.html               # Login/Register page
│   ├── dashboard.html           # Main dashboard page
│   └── assets/
│       ├── css/
│       │   └── style.css        # Styles for all pages
│       └── js/
│           ├── auth.js          # Authentication logic
│           └── dashboard.js     # Dashboard logic
│
└── README.md                    # This file
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MySQL** (v5.7 or higher) - [Download](https://www.mysql.com/downloads/)
3. **npm** (comes with Node.js)
4. **Git** (optional) - [Download](https://git-scm.com/)

### Verify Installation
```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check MySQL version
mysql --version
```

---

## 🚀 Installation & Setup

### Step 1: Clone or Download the Project

```bash
# If using git
git clone https://github.com/r-kjha/Buyer_Portal-TechKraft.git
cd buyer-portal

# Or manually download and extract the zip file
```

### Step 2: Set Up MySQL Database

1. **Create a Database**
   
   Create a new MySQL database called `buyer_portal`:
   ```bash
   mysql -u root -p -e "CREATE DATABASE buyer_portal;"
   ```

2. **Configure Database Credentials**
   
   Edit the `.env` file in the `backend/` directory with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=buyer_portal
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRE=24h
   PORT=5000
   NODE_ENV=development
   ```

3. **Import the Database Schema**
   
   Choose one of the following methods:

   **Option A: Using Command Line (Recommended)**
   ```bash
   mysql -u root -p buyer_portal < backend/config/db-setup.sql
   ```

   **Option B: Using phpMyAdmin**
   - Open phpMyAdmin in your browser
   - Select the `buyer_portal` database
   - Go to the "Import" tab
   - Choose the file `backend/config/db-setup.sql`
   - Click "Import"

### Step 3: Set Up Backend

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Test Backend**
   ```bash
   npm start
   ```

   You should see:
   ```
   Server is running on http://localhost:5000
   Health check: http://localhost:5000/api/health
   ```

   Press `Ctrl+C` to stop the server.

### Step 4: Set Up Frontend

No installation needed for the frontend! Simply open the HTML files in your browser.

---

## ▶️ Running the Application

### Terminal 1: Start Backend Server

```bash
cd backend
npm start

# You should see: Server is running on http://localhost:5000
```

### Terminal 2: Open Frontend

The frontend is pure HTML/CSS/JavaScript, so you can:

#### Option A: Open files directly (Simplest)
1. Navigate to the `frontend` folder
2. Right-click on `login.html`
3. Select "Open with" → Your browser
4. Or drag `login.html` into your browser window

#### Option B: Use Live Server (Recommended)
1. If you have VS Code with Live Server extension:
   - Right-click on `login.html`
   - Select "Open with Live Server"

#### Option C: Use Python HTTP Server
```bash
# In the frontend directory
cd frontend
python -m http.server 8000

# Then open http://localhost:8000/login.html in browser
```

#### Option D: Use Node HTTP Server
```bash
# Install http-server globally (one time)
npm install -g http-server

# In the frontend directory
cd frontend
http-server

# Then open http://localhost:8080/login.html in browser
```

### ⚠️ Important: Update Backend URL if Different

The frontend assumes the backend is running at `http://localhost:5000/api`

**If your backend is running on a different URL**, update the API URLs in:
1. `frontend/assets/js/auth.js` - Line 1
2. `frontend/assets/js/dashboard.js` - Line 1

Change:
```javascript
const API_URL = 'http://localhost:5000/api';
```

To your actual backend URL:
```javascript
const API_URL = 'http://your-backend-url:port/api';
```

**Examples:**
- Local with different port: `http://localhost:3000/api`
- Remote server: `http://api.example.com/api`

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### 1. Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (201):
{
  "message": "User registered successfully"
}

Response (400):
{
  "error": "Name, email, and password are required"
}

Response (409):
{
  "error": "User with this email already exists"
}
```

#### 2. Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "buyer"
  }
}

Response (401):
{
  "error": "Invalid email or password"
}
```

### Favorites Endpoints

#### 3. Get All Properties
```
GET /favourites/properties
Authorization: Bearer <token>

Response (200):
{
  "properties": [
    {
      "id": 1,
      "title": "Modern Apartment Downtown",
      "location": "Downtown, City Center",
      "price": "500000",
      "description": "Beautiful 2BHK apartment with modern amenities",
      "image_url": "https://via.placeholder.com/300x200?text=Apartment1",
      "created_at": "2026-03-29T10:30:00.000Z"
    },
    ...
  ]
}

Response (401):
{
  "error": "No token provided"
}
```

#### 4. Get User's Favorites
```
GET /favourites/my-favourites
Authorization: Bearer <token>

Response (200):
{
  "favourites": [
    {
      "id": 1,
      "title": "Modern Apartment Downtown",
      "location": "Downtown, City Center",
      "price": "500000",
      "description": "Beautiful 2BHK apartment with modern amenities",
      "image_url": "https://via.placeholder.com/300x200?text=Apartment1",
      "favourite_id": 1,
      "created_at": "2026-03-29T10:30:00.000Z"
    },
    ...
  ]
}
```

#### 5. Add to Favorites
```
POST /favourites/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "propertyId": 1
}

Response (201):
{
  "message": "Property added to favourites"
}

Response (409):
{
  "error": "Property already in favourites"
}

Response (404):
{
  "error": "Property not found"
}
```

#### 6. Remove from Favorites
```
POST /favourites/remove
Authorization: Bearer <token>
Content-Type: application/json

{
  "propertyId": 1
}

Response (200):
{
  "message": "Property removed from favourites"
}

Response (404):
{
  "error": "Property not in favourites"
}
```

---

## 📖 Example Flows

### Flow 1: Complete User Journey (Sign Up → Login → Add Favorites)

#### Step 1: Sign Up
1. Open `login.html` in your browser
2. Click "Sign up here" link
3. Fill in the registration form:
   - **Name:** John Doe
   - **Email:** john@example.com
   - **Password:** password123
4. Click "Sign Up" button
5. You'll see success message and be switched back to login form
6. Note: The form pre-fills the email you just registered

#### Step 2: Login
1. Fill in login form with registered credentials:
   - **Email:** john@example.com
   - **Password:** password123
2. Click "Login" button
3. See "Login successful! Redirecting..." message
4. You'll be redirected to `dashboard.html`

#### Step 3: View Dashboard
1. You can see your profile information at the top
2. **Left side:** "My Favourites" section (empty initially)
3. **Right side:** "Available Properties" section (shows 5 sample properties)

#### Step 4: Add to Favorites
1. In the "Available Properties" section, click "❤️ Add to Favourites" button on any property
2. See success message: "✅ Property added to your favourites!"
3. The property will now appear in the "My Favourites" section
4. The button changes to "❌ Remove" for quick removal

#### Step 5: Remove from Favorites
1. In the "My Favourites" section, click "❌ Remove from Favourites"
2. Confirm the action when prompted
3. Property is removed from your favorites list
4. Property reappears in the "Available Properties" section

#### Step 6: Logout
1. Click "Logout" button in the top-right corner
2. You'll be redirected back to the login page

---

### Flow 2: Test Data Isolation (Verify User Privacy)

#### Setup
1. You should have at least 2 browser tabs/windows open
2. Tab 1: Login with User account
3. Tab 2: Login with different user account

#### Test
1. **Tab 1:** Add properties 1, 2, 3 to favorites
2. **Tab 2:** Add properties 4, 5 to favorites
3. **Tab 1:** Refresh the page - you should only see properties 1, 2, 3
4. **Tab 2:** Refresh the page - you should only see properties 4, 5
5. This confirms that users can't see each other's favorites (data isolation works)

---

### Flow 3: Test Error Handling

#### Invalid Login
1. Go to login page
2. Enter wrong email or password
3. You should see: "Invalid email or password" error

#### Duplicate Email Registration
1. Register with `test@example.com`
2. Try to register again with same email
3. You should see: "User with this email already exists" error

#### Short Password
1. Try to register with password less than 6 characters
2. You should see: "Password must be at least 6 characters" error

#### Missing Token
1. Try to access API directly without token:
   ```bash
   curl http://localhost:5000/api/favourites/properties
   ```
2. You should see: "No token provided" error

---

## 🔐 Security Features

### 1. Password Security
- Passwords are hashed using **bcryptjs** with salt rounds
- Passwords are **never** stored in plain text
- Passwords are **never** returned in API responses

### 2. Authentication
- **JWT (JSON Web Tokens)** for stateless authentication
- Tokens include user ID, email, name, and role
- Tokens expire in 24 hours for security
- **Bearer token** pattern for API requests

### 3. Authorization
- **Middleware validation** on all protected routes
- Users can only access their own data
- Foreign key constraints ensure data integrity

### 4. Input Validation
- **Server-side validation** on all inputs
- Email format validation
- Password length requirements
- Empty field checks

### 5. HTTP Security
- **CORS** enabled for frontend-backend communication
- Proper HTTP status codes
- Error messages don't reveal sensitive information

### 6. Database Security
- **Unique constraints** on user email and favorite combinations
- **Foreign key constraints** for data relationships
- Indexed queries for performance

---

## 🐛 Troubleshooting

### "Cannot find module 'express'"
**Solution:**
```bash
cd backend
npm install
```

### "Error: connect ECONNREFUSED 127.0.0.1:3306"
**Problem:** MySQL is not running
**Solution:**
```bash
# Windows: Start MySQL service from Services
# Mac: brew services start mysql
# Linux: sudo systemctl start mysql
```

### "Access denied for user 'root'@'localhost'"
**Problem:** Wrong MySQL password in `.env`
**Solution:**
1. Check your MySQL root password
2. Update `.env` file with correct password
3. Restart backend server

### "CORS error in browser console"
**Problem:** Frontend and backend are not on same origin
**Solution:**
- Both frontend (`localhost:8000`) and backend (`localhost:5000`) are running
- CORS is already enabled in `server.js`
- No additional configuration needed

### "Token has expired"
**Problem:** JWT token expired (24 hours)
**Solution:**
1. Simply logout and login again
2. New token will be generated

### "Property not found" or "You don't have this in favorites"
**Problem:** Property ID doesn't exist or data mismatch
**Solution:**
1. Refresh the dashboard
2. Make sure you're working with correct property IDs
3. Check MySQL database for data

### Database not set up properly
**Problem:** Tables not created
**Solution:**
```bash
# Re-run the SQL setup file
mysql -u root -p buyer_portal < backend/config/db-setup.sql

# Or manually copy and paste SQL commands
```

### Port 5000 already in use
**Problem:** Another application is using port 5000
**Solution:**
```bash
# Option 1: Change PORT in .env to different port (e.g., 5001)
# Option 2: Kill the process on port 5000

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

---

## 📞 Support

If you encounter any issues:

1. Check the **Troubleshooting** section above
2. Verify all prerequisites are installed
3. Ensure both MySQL and Node servers are running
4. Contact me via email (hi@rkjha.dev) or Whatsapp (9869696855)


---

## 📄 License

This project is created for educational purposes.

---
