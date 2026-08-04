const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Cache database connection across serverless invocations
let isConnected = false;

const connectDB = async () => {
  if (isConnected && mongoose.connection.readyState === 1) {
    return;
  }
  try {
    const db = await mongoose.connect(process.env.MONGO_URI);
    isConnected = db.connections[0].readyState === 1;
    console.log('MongoDB Connected successfully');
  } catch (err) {
    console.error('MongoDB Connection Error:', err);
  }
};

// Connect DB middleware safely
app.use(async (req, res, next) => {
  if (process.env.MONGO_URI) {
    await connectDB();
  }
  next();
});

// Import API Routes
try {
  app.use('/api/auth', require('../routes/authRoutes'));
  app.use('/api/movies', require('../routes/movieRoutes'));
  app.use('/api/watchlist', require('../routes/watchlistRoutes'));
  app.use('/api/reviews', require('../routes/reviewRoutes'));
} catch (err) {
  console.error('Route load error:', err.message);
}

// Serve Static Assets from public directory
app.use(express.static(path.join(__dirname, '../public')));

// Serve index.html on root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Export App for Vercel
module.exports = app;