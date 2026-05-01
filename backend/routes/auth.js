// ============================================
// AUTH ROUTES - routes/auth.js
// ============================================
// Handles user registration and login

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ============================================
// REGISTER - POST /api/auth/register
// ============================================
router.post('/register', async (req, res) => {
  try {
    // Extract data from request body
    const { name, email, password, campus } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    
    // Create new user (password auto-hashes via pre-save middleware)
    const newUser = new User({
      name,
      email,
      password,
      campus: campus || 'UBC',
    });
    
    // Save to database
    await newUser.save();
    
    // Create JWT token (used to authenticate future requests)
    const token = jwt.sign(
      { userId: newUser._id },
      process.env.JWT_SECRET || 'your_secret_key',
      { expiresIn: '7d' }  // Token expires in 7 days
    );
    
    // Send response
    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// LOGIN - POST /api/auth/login
// ============================================
router.post('/login', async (req, res) => {
  try {
    // Extract credentials
    const { email, password } = req.body;
    
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    // Compare passwords
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    // Create JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'your_secret_key',
      { expiresIn: '7d' }
    );
    
    // Send response with token
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;