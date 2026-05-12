const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const userService = require('../services/user.service');

const profile = asyncHandler(async (req, res) => {
  const data = await userService.getProfile(req.user._id);
  return successResponse(res, 'Profile fetched successfully', data || {});
});

const customers = asyncHandler(async (req, res) => {
  const data = await userService.getCustomers();
  return successResponse(res, 'Customers fetched successfully', data);
});

module.exports = { profile, customers };
