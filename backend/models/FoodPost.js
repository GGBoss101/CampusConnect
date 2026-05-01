// ============================================
// FOOD POST MODEL - models/FoodPost.js
// ============================================
// Tracks leftover food posted by clubs/events

const mongoose = require('mongoose');

const foodPostSchema = new mongoose.Schema({
  
  // Post details
  title: {
    type: String,
    required: true,
    // Example: "Pizza Leftover from CS Club Meeting"
  },
  description: String,
  quantity: String,  // "3 slices", "Full pizza", etc.
  
  // Creator
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  club: String,
  
  // Location & Time
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: [Number],  // [longitude, latitude]
  },
  locationName: String,  // e.g., "CS Building Room 201"
  
  // Availability window
  availableUntil: {
    type: Date,
    required: true,  // When food stops being available
  },
  
  // Status
  image: String,  // Photo of food
  claimed: {
    type: Boolean,
    default: false,
  },
  claimedBy: mongoose.Schema.Types.ObjectId,  // User ID if claimed
  
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

foodPostSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('FoodPost', foodPostSchema);