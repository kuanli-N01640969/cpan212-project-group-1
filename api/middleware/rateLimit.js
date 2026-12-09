import rateLimit from 'express-rate-limit';

// Limits repeated auth requests per IP over a 15-minute window
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes in milliseconds
  limit: 5,                // express-rate-limit v7+ uses `limit` (not `max`)
  standardHeaders: 'draft-7', // Sends standard RateLimit-* response headers
  legacyHeaders: false,     // Disables deprecated X-RateLimit-* headers
  message: {
    error: {
      message: 'Too many authentication attempts. Please try again later.', // Consistent 429 error payload
    },
  },
});