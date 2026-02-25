# 📝 Quick Copy-Paste Instructions

## Step 1: Open the Backend .env File

**File Location:** `e:\smartInternz\backend\.env`

Open this file in VS Code or any text editor.

---

## Step 2: Find and Replace These Two Lines

### 🔴 LINE 1 - MongoDB Connection String

**Find this line:**
```
MONGODB_URI=PASTE_YOUR_MONGODB_CONNECTION_STRING_HERE
```

**Replace the entire line with:**
```
MONGODB_URI=your_actual_mongodb_connection_string
```

**Example:**
```
MONGODB_URI=mongodb+srv://johndoe:mypassword123@cluster0.abcd.mongodb.net/nl_database?retryWrites=true&w=majority
```

---

### 🔴 LINE 2 - Gemini API Key

**Find this line:**
```
GEMINI_API_KEY=PASTE_YOUR_GEMINI_API_KEY_HERE
```

**Replace the entire line with:**
```
GEMINI_API_KEY=your_actual_gemini_api_key
```

**Example:**
```
GEMINI_API_KEY=AIzaSyC3X2Y5Z7A9B1C2D3E4F5G6H7I8J9K0L1M
```

---

## Step 3: Save the File

Press `Ctrl + S` to save the file.

---

## Step 4: Install and Run

Open PowerShell and run:

```powershell
# Install backend dependencies
cd backend
npm install

# Start backend (keep this running)
npm start
```

**Open NEW PowerShell terminal:**

```powershell
# Install frontend dependencies
cd frontend
npm install

# Start frontend
npm start
```

---

## ✅ Done!

Your app will open at `http://localhost:3000`

See [SETUP_YOUR_KEYS.md](SETUP_YOUR_KEYS.md) for detailed instructions on getting your API keys.

---

## 🆘 Still Stuck?

The file you need to edit is:
```
e:\smartInternz\backend\.env
```

Just replace the TWO placeholder texts with your actual keys!
