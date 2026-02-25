# Quick Start Guide

🚀 **Get your Natural Language Database Interface running in 5 minutes!**

## Prerequisites Check

Before starting, make sure you have:
- [ ] Node.js installed (v14+)
- [ ] MongoDB running (local or Atlas)
- [ ] OpenAI API Key

## Quick Setup

### 1. Backend Setup (2 minutes)

```powershell
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env file and add your keys:
# - MONGODB_URI=your_mongodb_connection_string
# - OPENAI_API_KEY=your_openai_api_key

# Start backend
npm start
```

### 2. Frontend Setup (2 minutes)

Open a **new terminal**:

```powershell
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file (optional - default works)
copy .env.example .env

# Start frontend
npm start
```

### 3. Test It! (1 minute)

1. Browser opens at `http://localhost:3000`
2. Type: "Show all customers"
3. Click **Query** button
4. See the results!

## Need API Keys?

### OpenAI API Key
1. Go to: https://platform.openai.com/api-keys
2. Sign up/Login
3. Create new secret key
4. Copy and paste in backend `.env`

### MongoDB Connection String

**Option A: Local MongoDB**
```
MONGODB_URI=mongodb://localhost:27017/nl_database
```

**Option B: MongoDB Atlas (Free)**
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free cluster (M0)
3. Create database user
4. Get connection string
5. Paste in backend `.env`

## Add Sample Data

To test queries, you need some data in MongoDB:

```powershell
# See SAMPLE_DATA.md for copy-paste commands
# Or use MongoDB Compass to import data
```

Quick sample data (MongoDB Shell):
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

## Verify Everything Works

✅ Backend running: `http://localhost:5000` shows API status  
✅ Frontend running: `http://localhost:3000` shows UI  
✅ Try query: "Show all customers" returns results  

## Example Queries to Try

Once you have data:

```
✨ "Show all customers"
✨ "Find products with price greater than 1000"
✨ "List customers from Delhi"
✨ "Count all orders"
✨ "Show top 5 products by price"
```

## Troubleshooting

**Backend won't start?**
- Check MongoDB is running
- Verify API keys in `.env`
- Check port 5000 is free

**Frontend can't connect?**
- Ensure backend is running on port 5000
- Check console for errors
- Verify CORS settings

**No collections found?**
- Add sample data to MongoDB
- Restart backend after adding data

## What's Next?

1. ✅ Query your data in plain English
2. ✅ Save frequently used queries as templates
3. ✅ Explore different query patterns
4. ✅ Share with your team!

## Need Help?

- 📖 Full guide: `INSTALLATION.md`
- 📚 API docs: `API_DOCUMENTATION.md`
- 💾 Sample data: `SAMPLE_DATA.md`
- 📘 Main README: `README.md`

---

**Built with ❤️ by Team TheSprit**

Happy Querying! 🎉
