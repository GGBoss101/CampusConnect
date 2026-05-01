// ============================================
// RSVP ROUTES - routes/rsvps.js
// ============================================
// Handles RSVPs and attendance tracking

const express = require('express');
const router = express.Router();
const RSVP = require('../models/RSVP');
const Event = require('../models/Event');
const auth = require('../middleware/auth');

// ============================================
// CREATE RSVP - POST /api/rsvps
// ============================================
// User RSVP's to an event
router.post('/', auth, async (req, res) => {
  try {
    const { eventId, status = 'going' } = req.body;
    
    // Check if already RSVP'd
    const existingRSVP = await RSVP.findOne({
      user: req.user.userId,
      event: eventId,
    });
    
    if (existingRSVP) {
      // Update existing RSVP
      existingRSVP.status = status;
      await existingRSVP.save();
      return res.json({ message: 'RSVP updated', rsvp: existingRSVP });
    }
    
    // Create new RSVP
    const newRSVP = new RSVP({
      user: req.user.userId,
      event: eventId,
      status,
    });
    
    await newRSVP.save();
    
    // Increment event's RSVP count
    await Event.findByIdAndUpdate(eventId, { $inc: { rsvpCount: 1 } });
    
    res.status(201).json({
      message: 'RSVP created',
      rsvp: newRSVP,
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// GET RSVPs FOR EVENT - GET /api/rsvps/event/:eventId
// ============================================
router.get('/event/:eventId', async (req, res) => {
  try {
    const rsvps = await RSVP.find({ event: req.params.eventId })
      .populate('user', 'name profileImage');
    
    res.json(rsvps);
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// GET USER'S RSVPs - GET /api/rsvps/user/me
// ============================================
router.get('/user/me', auth, async (req, res) => {
  try {
    const rsvps = await RSVP.find({ user: req.user.userId })
      .populate('event');  // Include full event details
    
    res.json(rsvps);
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;