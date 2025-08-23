const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const debug = require('debug')('api:server');

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();

// --- Database Connection ---
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    debug('MongoDB Connected...');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    // Exit process with failure
const express = require('express');
const cors = require('cors');
// ... other requires

const app = express();

// ==> ADD THIS LINE <==
// This allows your frontend to make requests to your backend.
app.use(cors());

// This is also important for handling JSON data from the frontend
app.use(express.json());

// ... rest of your server code (routes, etc.)
    process.exit(1);
  }
};

connectDB();

// --- Middleware ---
// Enable CORS for your frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
}));

// Body Parser Middleware to handle JSON data
app.use(express.json());

// --- API Routes ---
app.get('/api/health', (req, res) => res.json({ status: 'UP', timestamp: new Date().toISOString() }));
app.use('/api/auth', require('./routes/auth'));
// You can add more routes here in the future
// app.use('/api/users', require('./routes/users'));

// --- Server Startup ---
const PORT = process.env.PORT || 3001;

const server = app.listen(PORT, () => {
  debug(`🚀 Sports Kitchen Backend running on port ${PORT}`);
  debug(`✅ Health check available at http://localhost:${PORT}/api/health`);
});

// Handle unhandled promise rejections for better error handling
process.on('unhandledRejection', (err, promise) => {
  console.error(`Server Error: ${err.message}`);
  server.close(() => process.exit(1));
});