const rateLimit = require('express-rate-limit');
const make = (limit, message, extra = {}) => rateLimit({
  windowMs: 15 * 60 * 1000, limit, message: { message },
  standardHeaders: true, legacyHeaders: false, ...extra,
});
exports.apiLimiter = make(500, 'Too many requests, try again later');
exports.authLimiter = make(10, 'Too many failed attempts, try again in 15 minutes', { skipSuccessfulRequests: true });
exports.otpLimiter = make(10, 'Too many OTP requests, try again in 15 minutes');
