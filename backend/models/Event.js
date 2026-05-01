// ============================================
// EVENT MODEL - models/Event.js
// ============================================
// Defines structure of Event documents in MongoDB

const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  
  // Event details
  title: {
    type: String,
    required: true,
  },
  description: String,
  category: {
    type: String,
    enum: ['social', 'academic', 'sports', 'food', 'networking'],
  },
  
  // Creator info
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',  // Links to User model
    required: true,
  },
  club: String,  // Club name if organized by a club
  
  // Location & Time
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number],  // [longitude, latitude]
      required: true,
    },
  },
  locationName: String,  // Human-readable location (e.g., "Nest Patio")
  
  startTime: {
    type: Date,
    required: true,
  },
  endTime: Date,
  
  // Engagement
  image: String,  // Event poster image
  maxCapacity: Number,
  rsvpCount: {
    type: Number,
    default: 0,
  },
  
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: Date,
});

// Create geospatial index (for map proximity queries)
// This allows us to query "find events near coordinates"
eventSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Event', eventSchema);