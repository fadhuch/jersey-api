const bcrypt = require('bcryptjs');
const User = require('../../users/models/user.model');
const googleClient = require('../../../config/google');
const env = require('../../../config/env');
const ApiError = require('../../../utils/apiError');
const { signAccessToken } = require('../../../services/jwt.service');

const toAuthPayload = (user) => {
  const token = signAccessToken({ userId: user._id, role: user.role });

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role
    }
  };
};

const register = async (payload) => {
  const existing = await User.findOne({ email: payload.email });
  if (existing) {
    throw new ApiError('Email already exists', 409);
  }

  const passwordHash = await bcrypt.hash(payload.password, 10);
  const user = await User.create({
    name: payload.name,
    email: payload.email,
    phone: payload.phone || '',
    passwordHash,
    role: 'customer'
  });

  return toAuthPayload(user);
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !user.passwordHash) {
    throw new ApiError('Invalid credentials', 401);
  }

  const matched = await bcrypt.compare(password, user.passwordHash);
  if (!matched) {
    throw new ApiError('Invalid credentials', 401);
  }

  return toAuthPayload(user);
};

const googleLogin = async ({ idToken }) => {
  if (!googleClient || !env.googleClientId) {
    throw new ApiError('Google OAuth is not configured', 500);
  }

  const ticket = await googleClient.verifyIdToken({
    idToken,
    audience: env.googleClientId
  });

  const payload = ticket.getPayload();
  if (!payload || !payload.email) {
    throw new ApiError('Invalid Google token', 401);
  }

  let user = await User.findOne({ email: payload.email });

  if (!user) {
    user = await User.create({
      name: payload.name || payload.email.split('@')[0],
      email: payload.email,
      googleId: payload.sub,
      role: 'customer'
    });
  } else if (!user.googleId) {
    user.googleId = payload.sub;
    await user.save();
  }

  return toAuthPayload(user);
};

module.exports = { register, login, googleLogin };
