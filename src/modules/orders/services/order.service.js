const Order = require('../models/order.model');
const Cart = require('../../cart/models/cart.model');
const Product = require('../../products/models/product.model');
const ApiError = require('../../../utils/apiError');
const { sendWhatsAppMessage } = require('../../../services/whatsapp.service');

const mapCartItemsToOrderItems = (cartItems) => {
  return cartItems.map((item) => ({
    productId: item.productId._id,
    productName: item.productId.name,
    quantity: item.quantity,
    price: item.priceSnapshot
  }));
};

const createOrderFromCart = async (user, payload, paymentOverrides = {}) => {
  const cart = await Cart.findOne({ userId: user._id }).populate('items.productId');
  if (!cart || cart.items.length === 0) {
    throw new ApiError('Cart is empty', 400);
  }

  let subtotal = 0;
  for (const item of cart.items) {
    if (!item.productId || item.productId.stock < item.quantity) {
      throw new ApiError('Some products are out of stock', 400);
    }
    subtotal += item.quantity * item.priceSnapshot;
  }

  const shippingFee = payload.shippingFee || 0;
  const total = subtotal + shippingFee;

  const orderItems = mapCartItemsToOrderItems(cart.items);

  const order = await Order.create({
    userId: user._id,
    items: orderItems,
    subtotal,
    shippingFee,
    total,
    paymentMethod: payload.paymentMethod,
    paymentStatus: paymentOverrides.paymentStatus || 'pending',
    orderStatus: paymentOverrides.orderStatus || 'pending',
    address: payload.address,
    phone: payload.phone,
    paymentDetails: paymentOverrides.paymentDetails || {}
  });

  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.productId._id, { $inc: { stock: -item.quantity } });
  }

  cart.items = [];
  await cart.save();

  await sendWhatsAppMessage({
    to: payload.phone,
    body: `Order confirmed. Order ID: ${order._id}. Total: ${order.total}`
  });

  return order;
};

const getMyOrders = async (userId) => {
  return Order.find({ userId }).sort({ createdAt: -1 });
};

const getOrderById = async (id, user) => {
  const order = await Order.findById(id);
  if (!order) throw new ApiError('Order not found', 404);

  if (user.role !== 'admin' && String(order.userId) !== String(user._id)) {
    throw new ApiError('Forbidden', 403);
  }

  return order;
};

const getAllOrders = async () => {
  return Order.find().sort({ createdAt: -1 });
};

const updateOrderStatus = async (id, payload) => {
  const order = await Order.findById(id);
  if (!order) throw new ApiError('Order not found', 404);

  if (payload.orderStatus) order.orderStatus = payload.orderStatus;
  if (payload.paymentStatus) order.paymentStatus = payload.paymentStatus;

  await order.save();

  if (order.orderStatus === 'shipped') {
    await sendWhatsAppMessage({ to: order.phone, body: `Order ${order._id} has been shipped.` });
  }

  if (order.orderStatus === 'delivered') {
    await sendWhatsAppMessage({ to: order.phone, body: `Order ${order._id} has been delivered.` });
  }

  return order;
};

module.exports = {
  createOrderFromCart,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus
};
