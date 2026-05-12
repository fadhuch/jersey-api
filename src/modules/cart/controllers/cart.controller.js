const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const cartService = require('../services/cart.service');

const add = asyncHandler(async (req, res) => {
  const data = await cartService.addToCart(req.user._id, req.body);
  return successResponse(res, 'Item added to cart', data);
});

const get = asyncHandler(async (req, res) => {
  const data = await cartService.getOrCreateCart(req.user._id);
  return successResponse(res, 'Cart fetched successfully', data);
});

const clear = asyncHandler(async (req, res) => {
  const data = await cartService.clearCart(req.user._id);
  return successResponse(res, 'Cart cleared successfully', data);
});

module.exports = { add, get, clear };
