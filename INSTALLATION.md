# Installation Guide

## Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Either local installation or MongoDB Atlas account
- **Gemini API Key** (FREE) - [Get it here](https://makersuite.google.com/app/apikey)
- **npm** or **yarn** package manager

## Step 1: Clone or Download the Project

If you haven't already, navigate to the project directory:

```bash
cd e:\smartInternz
```

## Step 2: Backend Setup

### 2.1 Install Backend Dependencies

```bash
cd backend
npm install
```

### 2.2 Configure Environment Variables

Create a `.env` file in the backend directory:

```bash
copy .env.example .env
```

Edit the `.env` file with your actual credentials:

```env
PORT=5000
NODE_ENV=development

# MongoDB Connection String
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/nl_database

# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/database_name?retryWrites=true&w=majority

# Gemini API Key (REQUIRED - FREE from Google)
GEMINI_API_KEY=sk-your-actual-gemini-api-key-here

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000
```

### 2.3 Set Up MongoDB

#### Option A: Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # Or run mongod manually
   mongod --dbpath="C:\data\db"
   ```

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Set up database access (create a user)
4. Get your connection string
5. Replace `username`, `password`, and cluster details in your `.env` file

### 2.4 Add Sample Data (Optional)

Create some sample collections for testing:

```javascript
// Connect to MongoDB shell or use MongoDB Compass
use nl_database

// Sample customers collection
db.customers.insertMany([
  { name: "John Doe", city: "Delhi", email: "john@example.com", age: 30 },
  { name: "Jane Smith", city: "Mumbai", email: "jane@example.com", age: 25 },
  { name: "Bob Johnson", city: "Delhi", email: "bob@example.com", age: 35 }
])

// Sample products collection
db.products.insertMany([
  { name: "Laptop", price: 50000, category: "Electronics", stock: 10 },
  { name: "Mouse", price: 500, category: "Accessories", stock: 50 },
  { name: "Keyboard", price: 1500, category: "Accessories", stock: 30 }
])

// Sample orders collection
db.orders.insertMany([
  { customerId: 1, product: "Laptop", amount: 50000, date: new Date("2024-01-15") },
  { customerId: 2, product: "Mouse", amount: 500, date: new Date("2024-01-20") }
])
```

### 2.5 Start Backend Server

```bash
npm start
```

You should see:
```
✅ MongoDB Connected: localhost
📊 Database: nl_database
🚀 Server running on port 5000
```

## Step 3: Frontend Setup

### 3.1 Install Frontend Dependencies

Open a new terminal and run:

```bash
cd frontend
npm install
```

### 3.2 Configure Environment Variables

Create a `.env` file in the frontend directory:

```bash
copy .env.example .env
```

Edit if needed (default values should work):

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_APP_NAME=NL Database Interface
```

### 3.3 Start Frontend Development Server

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Step 4: Verify Installation

1. **Check Backend**: Visit `http://localhost:5000` - you should see API status
2. **Check Frontend**: Visit `http://localhost:3000` - you should see the UI
3. **Try a Query**: Type "Show all customers" and click Query

## Troubleshooting

### Backend won't start

- **MongoDB Connection Error**: 
  - Ensure MongoDB is running
  - Check your connection string in `.env`
  - For Atlas, whitelist your IP address

- **Gemini API Error**:
  - Verify your API key is correct
  - Get a free key from https://makersuite.google.com/app/apikey

### Frontend won't connect to backend

- Check if backend is running on port 5000
- Verify `REACT_APP_API_URL` in frontend `.env`
- Check browser console for CORS errors

### No collections found

- Add sample data to MongoDB using the commands above
- Verify database connection

## API Key Setup

### Getting Gemini API Key (FREE!)

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key (starts with `AIza...`)
5. Paste it in your backend `.env` file

**Note**: Gemini API is FREE with generous usage limits! Keep your API key secure and never commit it to version control!

### MongoDB Atlas Setup

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free M0 cluster
3. Create database user:
   - Security → Database Access → Add New User
   - Choose password authentication
4. Whitelist IP:
   - Security → Network Access → Add IP Address
   - Add `0.0.0.0/0` for development (allow from anywhere)
5. Get connection string:
   - Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` with your actual password

## Next Steps

Once everything is running:

1. Try the example queries
2. Save your frequently used queries as templates
3. Explore different collections in your database
4. Customize the UI if needed

## Support

If you encounter any issues:

1. Check the console logs (both frontend and backend)
2. Verify all environment variables are set correctly
3. Ensure MongoDB and OpenAI API are accessible
4. Check the README.md for additional information

Happy querying! 🚀
