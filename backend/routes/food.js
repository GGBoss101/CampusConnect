// ============================================
// FOOD ROUTES - routes/food.js
// ============================================
// Handles food post creation and claiming

const express = require('express');
const router = express.Router();
const FoodPost = require('../models/FoodPost');
const auth = require('../middleware/auth');

// ============================================
// CREATE FOOD POST - POST /api/food
// ============================================
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, quantity, location, locationName, availableUntil, image, club } = req.body;
    
    const newFoodPost = new FoodPost({
      title,
      description,
      quantity,
      location: {
        type: 'Point',
        coordinates: [location.longitude, location.latitude],
      },
      locationName,
      availableUntil: new Date(availableUntil),
      postedBy: req.user.userId,
      image,
      club,
    });
    
    await newFoodPost.save();
    
    res.status(201).json({
      message: 'Food post created',
      foodPost: newFoodPost,
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// GET NEARBY FOOD - GET /api/food/nearby?lat=49.2&lng=-123.2&distance=2000
// ============================================
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, distance = 2000 } = req.query;
    
    const foodPosts = await FoodPost.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: parseInt(distance),
        },
      },
      availableUntil: { $gte: new Date() },  // Still available
      claimed: false,  // Not claimed yet
    })
    .populate('postedBy', 'name')
    .sort({ createdAt: -1 });  // Newest first
    
    res.json(foodPosts);
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// CLAIM FOOD - POST /api/food/:id/claim
// ============================================
router.post('/:id/claim', auth, async (req, res) => {
  try {
    const foodPost = await FoodPost.findById(req.params.id);
    
    if (!foodPost) {
      return res.status(404).json({ error: 'Food post not found' });
    }
    
    if (foodPost.claimed) {
      return res.status(400).json({ error: 'Food already claimed' });
    }
    
    if (new Date() > foodPost.availableUntil) {
      return res.status(400).json({ error: 'Food no longer available' });
    }
    
    // Mark as claimed
    foodPost.claimed = true;
    foodPost.claimedBy = req.user.userId;
    await foodPost.save();
    
    res.json({
      message: 'Food claimed!',
      foodPost,
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;