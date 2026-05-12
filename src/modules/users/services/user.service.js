const User = require('../models/user.model');

const getProfile = async (userId) => {
  return User.findById(userId).select('-passwordHash');
};

const getCustomers = async () => {
  return User.find({ role: 'customer' }).select('-passwordHash').sort({ createdAt: -1 });
};

module.exports = { getProfile, getCustomers };
