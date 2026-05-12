const Wishlist = require('../models/wishlist.model');

const getWishlist = async (userId) => {
  let wishlist = await Wishlist.findOne({ userId }).populate('productIds');
  if (!wishlist) {
    wishlist = await Wishlist.create({ userId, productIds: [] });
    wishlist = await Wishlist.findOne({ userId }).populate('productIds');
  }
  return wishlist;
};

const addWishlistItem = async (userId, productId) => {
  const wishlist = await getWishlist(userId);
  const exists = wishlist.productIds.some((id) => String(id._id || id) === String(productId));

  if (!exists) {
    wishlist.productIds.push(productId);
    await wishlist.save();
  }

  return Wishlist.findOne({ userId }).populate('productIds');
};

const removeWishlistItem = async (userId, productId) => {
  const wishlist = await getWishlist(userId);
  wishlist.productIds = wishlist.productIds.filter((id) => String(id._id || id) !== String(productId));
  await wishlist.save();
  return Wishlist.findOne({ userId }).populate('productIds');
};

module.exports = { getWishlist, addWishlistItem, removeWishlistItem };
