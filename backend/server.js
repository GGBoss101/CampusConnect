// ============================================
// BACKEND ENTRY POINT - server.js
// ============================================
// This is the main server file that starts the Express app
// and connects to MongoDB

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const app = express();

// ============================================
// MIDDLEWARE (request processors)
// ============================================

// CORS: Allow frontend to communicate with backend
// Without this, React Native can't make requests to Node server
app.use(cors());

// JSON Parser: Convert incoming JSON to JavaScript objects
// Any POST/PUT request with JSON body gets converted automatically
app.use(express.json());

// ============================================
// DATABASE CONNECTION
// ============================================

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.log('❌ MongoDB connection error:', err));

// ============================================
// ROUTES (API endpoints)
// ============================================

// Import route files
const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const rsvpRoutes = require('./routes/rsvps');
const foodRoutes = require('./routes/food');

// Mount routes
// Example: GET /api/auth/login → handled by authRoutes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/rsvps', rsvpRoutes);
app.use('/api/food', foodRoutes);

// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});