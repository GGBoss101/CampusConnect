// ============================================
// AUTH MIDDLEWARE - middleware/auth.js
// ============================================
// Verifies JWT token on protected routes

const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    // Get token from header
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token, authorization denied' });
    }
    
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
    
    // Attach user data to request so routes can access it
    req.user = { userId: decoded.userId };
    next();  // Continue to next route handler
    
  } catch (error) {
    res.status(401).json({ error: 'Token is invalid' });
  }
};

module.exports = auth;