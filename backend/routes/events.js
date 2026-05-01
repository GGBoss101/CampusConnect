// ============================================
// EVENT ROUTES - routes/events.js
// ============================================
// Handles event creation, retrieval, and filtering

const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const auth = require('../middleware/auth');  // Auth check

// ============================================
// CREATE EVENT - POST /api/events
// ============================================
// Requires authentication (user must be logged in)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, category, location, locationName, startTime, endTime, club, image } = req.body;
    
    // Create new event
    const newEvent = new Event({
      title,
      description,
      category,
      location: {
        type: 'Point',
        coordinates: [location.longitude, location.latitude],  // [lng, lat] order for GeoJSON
      },
      locationName,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      createdBy: req.user.userId,  // From auth middleware
      club,
      image,
    });
    
    await newEvent.save();
    
    res.status(201).json({
      message: 'Event created',
      event: newEvent,
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// GET ALL EVENTS - GET /api/events
// ============================================
router.get('/', async (req, res) => {
  try {
    // Find events happening in future, sort by start time
    const events = await Event.find({
      startTime: { $gte: new Date() }  // Only future events
    })
    .populate('createdBy', 'name')  // Include creator name
    .sort({ startTime: 1 })  // Earliest first
    .limit(50);  // Limit to 50 results
    
    res.json(events);
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// GET EVENTS BY LOCATION - GET /api/events/nearby?lat=49.2&lng=-123.2&distance=5000
// ============================================
// Distance in meters (5000m = 5km)
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, distance = 5000 } = req.query;
    
    // GeoJSON query: find events within specified distance
    const events = await Event.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: parseInt(distance),  // Distance in meters
        },
      },
      startTime: { $gte: new Date() }
    })
    .populate('createdBy', 'name')
    .limit(20);
    
    res.json(events);
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// GET SINGLE EVENT - GET /api/events/:id
// ============================================
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate({
        path: 'rsvps',  // If you have RSVP reference
        populate: { path: 'user', select: 'name' }
      });
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.json(event);
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;