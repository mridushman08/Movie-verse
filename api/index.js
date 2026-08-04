const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('../config/db');

dotenv.config();

const app = express();

// Middleware to ensure DB is connected on every request
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', require('../routes/authRoutes'));
app.use('/api/movies', require('../routes/movieRoutes'));
app.use('/api/watchlist', require('../routes/watchlistRoutes'));
app.use('/api/reviews', require('../routes/reviewRoutes'));

// Serve Static Frontend Assets
app.use(express.static(path.join(__dirname, '../public')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Export Express App for Vercel Serverless Function
module.exports = app;