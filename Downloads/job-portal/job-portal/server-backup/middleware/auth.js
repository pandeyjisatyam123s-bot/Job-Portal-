const jwt = require('jsonwebtoken');
const User = require('../models/User');
exports.auth = (...roles) => async (req, res, next) => {
  let id;
  try {
    id = jwt.verify((req.headers.authorization || '').replace('Bearer ', ''), process.env.JWT_SECRET).id;
  } catch { return res.status(401).json({ message: 'Please log in' }); }
  try {
    req.user = await User.findById(id);
    if (!req.user) return res.status(401).json({ message: 'Please log in' });
    if (roles.length && !roles.includes(req.user.role)) return res.status(403).json({ message: 'Access denied' });
    next();
  } catch (e) { next(e); }
};
exports.wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
