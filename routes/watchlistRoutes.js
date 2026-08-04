const express = require('express');
const User = require('../models/user');
const { protect } = require('../middlewares/authMiddleware'); // Updated to plural 'middlewares'

const router = express.Router();

// @route   GET /api/watchlist
router.get('/', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('watchlist');
    res.json(user.watchlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/watchlist/toggle
router.post('/toggle', protect, async (req, res) => {
  const { movieId } = req.body;

  try {
    const user = await User.findById(req.user._id);
    const index = user.watchlist.indexOf(movieId);

    if (index > -1) {
      user.watchlist.splice(index, 1); // Remove
    } else {
      user.watchlist.push(movieId); // Add
    }

    await user.save();
    res.json(user.watchlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;