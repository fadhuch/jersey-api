const Cart = require('../models/cart.model');
const Product = require('../../products/models/product.model');
const ApiError = require('../../../utils/apiError');

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ userId }).populate('items.productId');
  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
    cart = await Cart.findOne({ userId }).populate('items.productId');
  }
  return cart;
};

const addToCart = async (userId, { productId, quantity }) => {
  const product = await Product.findById(productId);
  if (!product || product.status !== 'active') {
    throw new ApiError('Product not available', 400);
  }

  if (product.stock < quantity) {
    throw new ApiError('Insufficient stock', 400);
  }

  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }

  const existing = cart.items.find((item) => String(item.productId) === String(productId));

  if (existing) {
    existing.quantity += quantity;
    existing.priceSnapshot = product.salePrice || product.price;
  } else {
    cart.items.push({
      productId,
      quantity,
      priceSnapshot: product.salePrice || product.price
    });
  }

  await cart.save();
  return Cart.findOne({ userId }).populate('items.productId');
};

const clearCart = async (userId) => {
  return Cart.findOneAndUpdate({ userId }, { items: [] }, { new: true });
};

module.exports = { getOrCreateCart, addToCart, clearCart };
