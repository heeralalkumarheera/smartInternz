# 🔑 API Keys Setup Guide

This guide will help you paste your Gemini API key and MongoDB connection string in the right places.

---

## 📍 Where to Paste Your Keys

### Backend Environment File
**File Location:** `e:\smartInternz\backend\.env`

This file has been created for you. Open it and replace the placeholder text:

1. **Find this line:**
   ```
   MONGODB_URI=PASTE_YOUR_MONGODB_CONNECTION_STRING_HERE
   ```
   **Replace with your MongoDB connection string**

2. **Find this line:**
   ```
   GEMINI_API_KEY=PASTE_YOUR_GEMINI_API_KEY_HERE
   ```
   **Replace with your Gemini API key**

### Frontend Environment File
**File Location:** `e:\smartInternz\frontend\.env`

This file is already configured. No changes needed! ✅

---

## 🔑 How to Get Your Keys

### 1. Gemini API Key (FREE!)

**Step 1:** Go to https://makersuite.google.com/app/apikey

**Step 2:** Sign in with your Google account

**Step 3:** Click "Create API Key"

**Step 4:** Copy the key (looks like: `AIzaSyXXXXXXXXXXXXXXXXXXXX`)

**Step 5:** Paste it in `backend\.env` file, replacing:
```
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXX
```

---

### 2. MongoDB Connection String

#### Option A: MongoDB Atlas (Cloud - Recommended)

**Step 1:** Go to https://www.mongodb.com/cloud/atlas

**Step 2:** Sign up or log in

**Step 3:** Click "Build a Database" → Choose "Free M0"

**Step 4:** Create cluster (takes 3-5 minutes)

**Step 5:** Create a database user:
- Go to "Database Access"
- Click "Add New Database User"
- Choose username and password (remember these!)
- Click "Add User"

**Step 6:** Whitelist IP address:
- Go to "Network Access"
- Click "Add IP Address"
- Click "Allow Access from Anywhere" (adds 0.0.0.0/0)
- Click "Confirm"

**Step 7:** Get connection string:
- Go back to "Database"
- Click "Connect" on your cluster
- Choose "Connect your application"
- Copy the connection string

**Step 8:** Your connection string looks like:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/database_name?retryWrites=true&w=majority
```

**Step 9:** Replace `<password>` with your actual password

**Step 10:** Paste it in `backend\.env` file:
```
MONGODB_URI=mongodb+srv://username:yourpassword@cluster0.xxxxx.mongodb.net/nl_database?retryWrites=true&w=majority
```

#### Option B: Local MongoDB

If you have MongoDB installed locally:
```
MONGODB_URI=mongodb://localhost:27017/nl_database
```

---

## ✅ Example of Completed .env File

Your `backend\.env` should look like this (with your actual values):

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# ========================================
# MongoDB Connection String
# ========================================
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.abcde.mongodb.net/nl_database?retryWrites=true&w=majority

# ========================================
# Gemini API Key
# ========================================
GEMINI_API_KEY=AIzaSyC3X2X2X2X2X2X2X2X2X2X2X2X2X2X2X2X

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000
```

---

## 🚀 After Pasting Your Keys

### 1. Install Dependencies

**Backend:**
```powershell
cd backend
npm install
```

**Frontend:** (New terminal)
```powershell
cd frontend
npm install
```

### 2. Start the Application

**Backend:**
```powershell
cd backend
npm start
```

**Frontend:** (New terminal)
```powershell
cd frontend
npm start
```

### 3. Add Sample Data

Open MongoDB Compass or MongoDB Shell and run:

```javascript
use nl_database

db.customers.insertMany([
  { name: "John Doe", city: "Delhi", age: 30 },
  { name: "Jane Smith", city: "Mumbai", age: 25 }
])

db.products.insertMany([
  { name: "Laptop", price: 50000, category: "Electronics" },
  { name: "Mouse", price: 500, category: "Accessories" }
])
```

See [SAMPLE_DATA.md](SAMPLE_DATA.md) for more sample data.

### 4. Test It!

1. Open browser: http://localhost:3000
2. Type: "Show all customers"
3. Click "Query" button
4. See results! 🎉

---

## ❗ Important Security Notes

- ✅ `.env` files are in `.gitignore` - your keys are safe
- ✅ Never share your API keys publicly
- ✅ Never commit `.env` files to GitHub
- ✅ Gemini API is FREE for reasonable usage
- ✅ MongoDB Atlas M0 tier is FREE forever

---

## 🆘 Troubleshooting

### "Invalid API Key" Error
- Check if Gemini API key is correct
- Make sure there are no extra spaces
- Verify key is active at https://makersuite.google.com/

### "MongoDB Connection Failed"
- Check MongoDB connection string is correct
- Verify password is correct (no `<` `>` brackets)
- Check if IP is whitelisted (0.0.0.0/0)
- Ensure cluster is running

### "Cannot find module '@google/generative-ai'"
- Run `npm install` in backend folder
- Check internet connection

---

## 📞 Quick Checklist

Before starting the application:

- [ ] Gemini API key pasted in `backend\.env`
- [ ] MongoDB connection string pasted in `backend\.env`
- [ ] No placeholder text left in `.env` file
- [ ] Ran `npm install` in backend folder
- [ ] Ran `npm install` in frontend folder
- [ ] MongoDB is accessible (Atlas or local)
- [ ] Sample data added to MongoDB

---

## 🎉 You're All Set!

Once you paste your keys and follow the steps above, your Natural Language Database Interface will be ready to use!

**Need the keys again?**
- Gemini: https://makersuite.google.com/app/apikey
- MongoDB: https://www.mongodb.com/cloud/atlas

Happy querying! 🚀
