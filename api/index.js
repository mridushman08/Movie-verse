const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('../config/db');

dotenv.config();

const app = express();

// Middleware to ensure DB connection is ready on every serverless invocation
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('Database Connection Error:', err);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', require('../routes/authRoutes'));
app.use('/api/movies', require('../routes/movieRoutes'));
app.use('/api/watchlist', require('../routes/watchlistRoutes'));
app.use('/api/reviews', require('../routes/reviewRoutes'));

// Serve Static Assets from the public directory
app.use(express.static(path.join(__dirname, '../public')));

// Fallback route to serve the main HTML page for non-API requests
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Export Express App as a Vercel Serverless Function
module.exports = app;