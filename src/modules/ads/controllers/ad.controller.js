const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const adService = require('../services/ad.service');

const create = asyncHandler(async (req, res) => {
  const data = await adService.createAd(req.body);
  return successResponse(res, 'Ad created successfully', data, 201);
});

const update = asyncHandler(async (req, res) => {
  const data = await adService.updateAd(req.params.id, req.body);
  return successResponse(res, 'Ad updated successfully', data);
});

const remove = asyncHandler(async (req, res) => {
  const data = await adService.deleteAd(req.params.id);
  return successResponse(res, 'Ad deleted successfully', data);
});

const list = asyncHandler(async (req, res) => {
  const data = await adService.getAds(req.query.status);
  return successResponse(res, 'Ads fetched successfully', data);
});

module.exports = { create, update, remove, list };
