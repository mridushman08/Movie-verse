const express = require('express');
const Review = require('../models/review'); 
const Movie = require('../models/movie');   
const { protect } = require('../middlewares/authMiddleware'); // Updated to plural 'middlewares'

const router = express.Router();

// @route   POST /api/reviews
router.post('/', protect, async (req, res) => {
  const { movieId, rating, text } = req.body;

  try {
    const review = await Review.create({
      user: req.user._id,
      movie: movieId,
      rating,
      text
    });

    // Recalculate average rating for the movie
    const reviews = await Review.find({ movie: movieId });
    const avgRating = (reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length).toFixed(1);

    await Movie.findByIdAndUpdate(movieId, {
      rating: parseFloat(avgRating),
      numRatings: reviews.length
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   GET /api/reviews/me (Logged-in user reviews)
router.get('/me', protect, async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user._id })
      .populate('movie', 'title year')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;