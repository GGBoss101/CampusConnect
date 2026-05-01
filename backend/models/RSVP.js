// ============================================
// RSVP MODEL - models/RSVP.js
// ============================================
// Tracks which users RSVP'd to which events

const mongoose = require('mongoose');

const rsvpSchema = new mongoose.Schema({
  
  // Relationship
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true,
  },
  
  // Status
  status: {
    type: String,
    enum: ['going', 'interested', 'not_going'],
    default: 'going',
  },
  
  // Meta
  rsvpDate: {
    type: Date,
    default: Date.now,
  },
});

// Prevent duplicate RSVPs (one user can only RSVP once per event)
rsvpSchema.index({ user: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('RSVP', rsvpSchema);