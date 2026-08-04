const express = require('express');

// Updated to match lowercase file naming (e.g., models/movie.js)
const Movie = require('../models/movie');

const router = express.Router();

// @route   GET /api/movies (Supports ?genre=Sci-Fi and ?search=dhurandhar)
router.get('/', async (req, res) => {
  try {
    const { genre, search } = req.query;
    let query = {};

    if (genre && genre !== 'All') {
      query.genre = { $regex: new RegExp(`^${genre}$`, 'i') };
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { genre: { $regex: search, $options: 'i' } }
      ];
    }

    const movies = await Movie.find(query).sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/movies
router.post('/', async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;