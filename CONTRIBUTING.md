# Contributing to Natural Language MongoDB Interface

Thank you for your interest in contributing! This guide will help you get started.

## Prerequisites

- **Node.js** 14+ (preferably 16+)
- **npm** 6+ or **yarn** 1.22+
- **MongoDB Atlas** account (or local MongoDB)
- **OpenAI API** account with available quota

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/smartInternz.git
cd smartInternz
```

### 2. Install Dependencies

**Install both backend and frontend dependencies:**

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Go back to root
cd ..
```

### 3. Configure Environment Variables

**⚠️ IMPORTANT: Never commit .env files. See [SECURITY.md](./SECURITY.md)**

**Backend Setup:**
```bash
# Copy the example file
cp backend/.env.example backend/.env

# Edit backend/.env and add:
# - MONGODB_URI: Your MongoDB Atlas connection string
# - OPENAI_API_KEY: Your OpenAI API key
# - ALLOWED_ORIGINS: Frontend URL (http://localhost:3000 for dev)

nano backend/.env  # or use your favorite editor
```

**Frontend Setup:**
```bash
# Copy the example file
cp frontend/.env.example frontend/.env.local

# Edit frontend/.env.local and add:
# - REACT_APP_API_URL: Backend URL (http://localhost:5000 for dev)

nano frontend/.env.local
```

### 4. Start the Development Servers

**In separate terminals:**

```bash
# Terminal 1: Start Backend (from backend directory)
cd backend
npm start
# Server will run on http://localhost:5000

# Terminal 2: Start Frontend (from frontend directory)
cd frontend
npm start
# App will open on http://localhost:3000
```

## Development Workflow

### File Structure

```
smartInternz/
├── backend/
│   ├── controllers/        # Request handlers
│   ├── services/          # Business logic
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Express middleware
│   ├── config/            # Configuration
│   ├── server.js          # Entry point
│   └── .env.example       # Environment template
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API client
│   │   ├── styles/        # CSS files
│   │   └── App.js         # Main component
│   └── .env.example       # Environment template
└── docs/                  # Documentation
```

### Code Style

- **JavaScript/React**: Follow [Airbnb style guide](https://github.com/airbnb/javascript)
- **Backend**: Use ES6+ syntax  
- **Frontend**: Use functional components with hooks
- **Comments**: Add comments for complex logic
- **Naming**: Use descriptive, camelCase names

### Making Changes

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**:
   - Edit code in your preferred editor
   - Test locally before committing
   - Follow code style guidelines

3. **Test Your Changes**:
   ```bash
   # Backend testing
   cd backend
   npm test

   # Frontend testing
   cd ../frontend
   npm test
   ```

4. **Commit with Clear Messages**:
   ```bash
   git add .gitignore backend/.env.example frontend/.env.example
   git add src/  components/  # etc - NEVER .env files!
   git commit -m "feat: Add feature description"
   ```

5. **Push and Create Pull Request**:
   ```bash
   git push origin feature/your-feature-name
   ```

### Commit Message Convention

```
feat: Add new feature
fix: Fix a bug
docs: Update documentation
style: Format code
refactor: Restructure code
test: Add or update tests
chore: Update dependencies
```

## Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
npm test -- --coverage  # With coverage report
```

### Manual Testing
1. Start both servers
2. Open http://localhost:3000
3. Test queries through the UI
4. Check browser console for errors
5. Check backend logs for issues

## Common Issues

### MongoDB Connection Issues
- Verify connection string is URL-encoded
- Check IP whitelist in MongoDB Atlas
- Ensure database exists

### OpenAI API Errors
- Check API key is valid and has quota
- Verify billing is set up
- Check rate limits

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Frontend Can't Connect to Backend
- Verify backend is running on port 5000
- Check REACT_APP_API_URL in .env.local
- Check browser network tab for CORS errors

## Security Considerations

⚠️ **Before committing or pushing:**

1. **Never commit `.env` files**
   - They are in `.gitignore` for this reason
   - Always use `.env.example` as template

2. **Review changes before pushing**:
   ```bash
   git diff origin/main
   ```

3. **Check for secrets**:
   ```bash
   git status | grep -i '\.env\|\.key\|secret'
   ```

See [SECURITY.md](./SECURITY.md) for detailed security guidelines.

## Submitting a Pull Request

1. **Ensure all tests pass**
2. **Update documentation** if needed
3. **Include a clear PR description**:
   ```
   ## Description
   Brief description of changes
   
   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update
   
   ## Testing
   How to test the changes
   
   ## Screenshots
   If UI changes, add screenshots
   ```
4. **Request review** from maintainers
5. **Address feedback** promptly

## Questions or Need Help?

- Check existing [Issues](https://github.com/yourusername/smartInternz/issues)
- Review [SECURITY.md](./SECURITY.md) for security questions
- Open a new issue with detailed description
- Respect the Code of Conduct

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback  
- Report inappropriate behavior to maintainers
- No harassment or discrimination

---

**Happy Contributing! 🚀**
