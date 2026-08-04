const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Middleware: Ensures MongoDB connection is active for serverless requests
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/movies', require('./routes/movieRoutes'));
app.use('/api/watchlist', require('./routes/watchlistRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));

// Serve static assets from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Root route to serve your main HTML page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Export express app for serverless environment
module.exports = app;

// Listen locally when developing on localhost
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}