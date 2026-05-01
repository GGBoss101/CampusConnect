// ============================================
// USER MODEL - models/User.js
// ============================================
// Defines the structure of a User document in MongoDB
// Think of it as a blueprint for user data

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Create a schema (defines what fields a user has)
const userSchema = new mongoose.Schema({
  
  // Basic info
  name: {
    type: String,
    required: true,  // Must provide name
  },
  email: {
    type: String,
    required: true,
    unique: true,    // No two users can have same email
  },
  password: {
    type: String,
    required: true,
  },
  
  // Campus info
  campus: {
    type: String,
    enum: ['UBC', 'SFU', 'Other'],  // Only these values allowed
    default: 'UBC',
  },
  
  // Profile
  bio: String,
  profileImage: String,
  
  // Social
  friends: [mongoose.Schema.Types.ObjectId],  // Array of user IDs
  followedClubs: [mongoose.Schema.Types.ObjectId],  // Array of club IDs
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,  // Auto-set to current time
  },
});

// Hash password before saving (security)
// This runs automatically before user document is saved
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare passwords during login
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Create and export the model
module.exports = mongoose.model('User', userSchema);