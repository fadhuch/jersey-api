const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const registerGuestService = require('../services/registerGuest.service');

const create = asyncHandler(async (req, res) => {
  const data = await registerGuestService.createRegistration(req.body);
  return successResponse(res, 'Guest registered successfully', data, 201);
});

const list = asyncHandler(async (req, res) => {
  const data = await registerGuestService.getRegistrations();
  return successResponse(res, 'Guest registrations fetched successfully', data);
});

module.exports = {
  create,
  list
};
