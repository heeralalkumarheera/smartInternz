const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables FIRST
const dotenvResult = dotenv.config({ path: path.join(__dirname, '.env') });
if (dotenvResult.error) {
  console.warn('⚠️ .env file not found:', dotenvResult.error.message);
} else {
  console.log('✅ .env file loaded from:', dotenvResult.path);
}

// Verify critical environment variables
if (!process.env.OPENAI_API_KEY) {
  console.error('❌ OPENAI_API_KEY not found in environment!');
  console.log('Environment keys available:', Object.keys(process.env).filter(k => k.includes('OPENAI') || k.includes('API')));
} else {
  console.log('✅ OPENAI_API_KEY loaded (length:', process.env.OPENAI_API_KEY.length, ')');
}

// NOW require routes (after env variables are loaded)
const queryRoutes = require('./routes/queryRoutes');

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet()); // Security headers
app.use(morgan('dev')); // Logging
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Natural Language Interface for MongoDB API',
    version: '1.0.0',
    status: 'running'
  });
});

app.use('/api/query', queryRoutes);

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV}`);
  console.log(`🌐 API available at http://localhost:${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.error(`❌ Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  process.exit(1);
});
