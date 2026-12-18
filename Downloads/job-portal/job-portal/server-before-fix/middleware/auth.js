const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

exports.auth = (...roles) => asyncHandler(async (req, res, next) => {
  let id;
  try {
    id = jwt.verify((req.headers.authorization || '').replace('Bearer ', ''), process.env.JWT_SECRET).id;
  } catch { throw new AppError(401, 'Please log in'); }
  req.user = await User.findById(id);
  if (!req.user) throw new AppError(401, 'Please log in');
  if (roles.length && !roles.includes(req.user.role)) throw new AppError(403, 'Access denied');
  next();
});
