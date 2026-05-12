const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const wishlistService = require('../services/wishlist.service');

const get = asyncHandler(async (req, res) => {
  const data = await wishlistService.getWishlist(req.user._id);
  return successResponse(res, 'Wishlist fetched successfully', data);
});

const add = asyncHandler(async (req, res) => {
  const data = await wishlistService.addWishlistItem(req.user._id, req.body.productId);
  return successResponse(res, 'Wishlist updated successfully', data);
});

const remove = asyncHandler(async (req, res) => {
  const data = await wishlistService.removeWishlistItem(req.user._id, req.params.productId);
  return successResponse(res, 'Wishlist item removed successfully', data);
});

module.exports = { get, add, remove };
