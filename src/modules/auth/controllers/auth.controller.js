const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const authService = require('../services/auth.service');

const register = asyncHandler(async (req, res) => {
  const data = await authService.register(req.body);
  return successResponse(res, 'User registered successfully', data, 201);
});

const login = asyncHandler(async (req, res) => {
  const data = await authService.login(req.body);
  return successResponse(res, 'User logged in successfully', data);
});

const google = asyncHandler(async (req, res) => {
  const data = await authService.googleLogin(req.body);
  return successResponse(res, 'Google login successful', data);
});

const logout = asyncHandler(async (req, res) => {
  return successResponse(res, 'User logged out successfully', {});
});

module.exports = { register, login, google, logout };
