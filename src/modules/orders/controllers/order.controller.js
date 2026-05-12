const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const orderService = require('../services/order.service');

const create = asyncHandler(async (req, res) => {
  const data = await orderService.createOrderFromCart(req.user, req.body);
  return successResponse(res, 'Order created successfully', data, 201);
});

const myOrders = asyncHandler(async (req, res) => {
  const data = await orderService.getMyOrders(req.user._id);
  return successResponse(res, 'Orders fetched successfully', data);
});

const single = asyncHandler(async (req, res) => {
  const data = await orderService.getOrderById(req.params.id, req.user);
  return successResponse(res, 'Order fetched successfully', data);
});

const all = asyncHandler(async (req, res) => {
  const data = await orderService.getAllOrders();
  return successResponse(res, 'All orders fetched successfully', data);
});

const updateStatus = asyncHandler(async (req, res) => {
  const data = await orderService.updateOrderStatus(req.params.id, req.body);
  return successResponse(res, 'Order updated successfully', data);
});

module.exports = { create, myOrders, single, all, updateStatus };
