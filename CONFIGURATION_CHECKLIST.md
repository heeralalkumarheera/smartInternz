# Configuration Checklist

Use this checklist to ensure your Natural Language Database Interface is properly configured.

## ✅ Pre-Installation Checklist

- [ ] Node.js v14 or higher installed
- [ ] npm or yarn package manager available
- [ ] MongoDB installed locally OR MongoDB Atlas account created
- [ ] OpenAI account created
- [ ] OpenAI API key obtained
- [ ] Code editor installed (VS Code recommended)

## ✅ Backend Configuration

### 1. Dependencies Installation
- [ ] Navigated to `backend` directory
- [ ] Ran `npm install`
- [ ] No errors during installation
- [ ] All packages installed successfully

### 2. Environment Variables
- [ ] Created `.env` file from `.env.example`
- [ ] Set `PORT` (default: 5000)
- [ ] Set `NODE_ENV` (development/production)
- [ ] Configured `MONGODB_URI`
- [ ] Added `OPENAI_API_KEY`
- [ ] Set `ALLOWED_ORIGINS`

#### MongoDB URI Format Check
- [ ] Local: `mongodb://localhost:27017/nl_database`
- [ ] Atlas: `mongodb+srv://username:password@cluster.mongodb.net/database_name`
- [ ] Connection string tested and working

#### OpenAI API Key Check
- [ ] API key starts with `sk-`
- [ ] API key is valid (not revoked)
- [ ] Account has credits available
- [ ] API key is kept secure (not in version control)

### 3. MongoDB Setup
- [ ] MongoDB service is running
- [ ] Database `nl_database` created (or auto-created)
- [ ] Can connect to MongoDB successfully
- [ ] Sample data added to at least one collection

### 4. Backend Testing
- [ ] Ran `npm start` in backend directory
- [ ] Server started on port 5000
- [ ] MongoDB connection successful
- [ ] No error messages in console
- [ ] API accessible at `http://localhost:5000`

## ✅ Frontend Configuration

### 1. Dependencies Installation
- [ ] Navigated to `frontend` directory
- [ ] Ran `npm install`
- [ ] No errors during installation
- [ ] All packages installed successfully

### 2. Environment Variables
- [ ] Created `.env` file from `.env.example`
- [ ] Set `REACT_APP_API_URL` (default: http://localhost:5000)
- [ ] Set `REACT_APP_APP_NAME` (optional)

### 3. Frontend Testing
- [ ] Ran `npm start` in frontend directory
- [ ] App opened in browser at `http://localhost:3000`
- [ ] No compilation errors
- [ ] UI loads correctly
- [ ] Console shows no errors

## ✅ Integration Testing

### 1. Basic Connectivity
- [ ] Backend is running on port 5000
- [ ] Frontend is running on port 3000
- [ ] Frontend can connect to backend
- [ ] No CORS errors in browser console

### 2. Database Collections
- [ ] At least one collection exists in MongoDB
- [ ] Can view collections in MongoDB Compass or shell
- [ ] Collections have sample data
- [ ] Collection names are accessible

### 3. Query Testing
- [ ] Can type a query in the UI
- [ ] Query button is clickable
- [ ] Query is sent to backend
- [ ] Results are displayed
- [ ] No errors in browser console
- [ ] No errors in backend console

### 4. Feature Testing
- [ ] Natural language query returns results
- [ ] Results display in table format
- [ ] Can save a query as template
- [ ] Can view saved templates
- [ ] Can use a saved template
- [ ] Can delete a template
- [ ] Example queries work correctly

## ✅ Sample Data Verification

- [ ] Customers collection has data
- [ ] Products collection has data
- [ ] Orders collection has data (optional)
- [ ] Sales collection has data (optional)
- [ ] Can view data in MongoDB
- [ ] Data structure is consistent

## ✅ Example Queries to Test

Try these queries to verify everything works:

1. Basic Query
   - [ ] "Show all customers" - Returns customer list

2. Filtered Query
   - [ ] "Find customers from Delhi" - Returns filtered results

3. Count Query
   - [ ] "How many products do we have?" - Returns count

4. Comparison Query
   - [ ] "Show products with price greater than 1000" - Returns filtered list

5. Sorting Query
   - [ ] "Show top 5 products by price" - Returns sorted limited results

## ✅ Security Checklist

- [ ] `.env` file is in `.gitignore`
- [ ] API keys are not in code
- [ ] MongoDB connection string is not hardcoded
- [ ] CORS is properly configured
- [ ] No sensitive data in console logs
- [ ] Error messages don't expose system details

## ✅ Performance Checklist

- [ ] Query response time is reasonable (< 5 seconds)
- [ ] Large result sets are paginated
- [ ] No memory leaks observed
- [ ] Backend doesn't crash with invalid queries
- [ ] Frontend handles errors gracefully

## ✅ Documentation Review

- [ ] README.md reviewed
- [ ] QUICK_START.md reviewed
- [ ] INSTALLATION.md reviewed
- [ ] API_DOCUMENTATION.md reviewed
- [ ] SAMPLE_DATA.md reviewed
- [ ] PROJECT_STRUCTURE.md reviewed

## 🚨 Common Issues Checklist

### Backend Won't Start
- [ ] Checked MongoDB is running
- [ ] Verified MONGODB_URI is correct
- [ ] Confirmed OpenAI API key is valid
- [ ] Checked port 5000 is not in use
- [ ] Reviewed backend console logs

### Frontend Won't Connect
- [ ] Backend is running
- [ ] REACT_APP_API_URL is correct
- [ ] No CORS errors in console
- [ ] Network connection is stable
- [ ] Firewall isn't blocking connection

### No Results Returned
- [ ] Database has data
- [ ] Collections are not empty
- [ ] Query is valid
- [ ] OpenAI API is responding
- [ ] MongoDB queries are executing

### OpenAI API Errors
- [ ] API key is correct
- [ ] Account has credits
- [ ] Rate limits not exceeded
- [ ] Internet connection is stable
- [ ] OpenAI service is operational

## ✅ Deployment Readiness (Optional)

For production deployment:

- [ ] Environment variables configured for production
- [ ] MongoDB Atlas production cluster ready
- [ ] CORS configured for production domain
- [ ] Error logging implemented
- [ ] Rate limiting added
- [ ] Authentication implemented (if needed)
- [ ] SSL/HTTPS configured
- [ ] Performance tested with load
- [ ] Backup strategy in place

## 📝 Configuration Values Reference

### Backend Environment Variables
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/nl_database
OPENAI_API_KEY=sk-your-key-here
ALLOWED_ORIGINS=http://localhost:3000
```

### Frontend Environment Variables
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_APP_NAME=NL Database Interface
```

## ✅ Final Verification

- [ ] All backend tests passed
- [ ] All frontend tests passed
- [ ] All integration tests passed
- [ ] Sample queries work correctly
- [ ] Documentation is accessible
- [ ] Project is ready for use

---

## 🎉 Success!

If all items are checked, your Natural Language Database Interface is fully configured and ready to use!

## 📞 Need Help?

If any items are not checked and you're stuck:

1. Review the specific documentation file for that area
2. Check console logs for error messages
3. Verify all API keys and connection strings
4. Ensure all required services are running
5. Review the PROJECT_STRUCTURE.md for understanding

---

**Configuration checklist completed on:** _________________

**Configured by:** _________________

**Notes:** _________________
