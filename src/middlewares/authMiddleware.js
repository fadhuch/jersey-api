const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../modules/users/models/user.model');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');

const authenticate = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new ApiError('Unauthorized', 401);
  }

  const token = authHeader.split(' ')[1];
  const decoded = jwt.verify(token, env.jwtSecret);

  const user = await User.findById(decoded.userId).select('-passwordHash');
  if (!user) {
    throw new ApiError('User not found', 401);
  }

  req.user = user;
  next();
});

const authorizeAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return next(new ApiError('Admin access required', 403));
  }
  return next();
};

module.exports = { authenticate, authorizeAdmin };
