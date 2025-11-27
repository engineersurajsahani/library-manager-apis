const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.',
  },
});

// Security headers
const securityHeaders = helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
});

module.exports = { limiter, securityHeaders };
