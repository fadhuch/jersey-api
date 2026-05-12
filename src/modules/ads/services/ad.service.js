const Ad = require('../models/ad.model');
const ApiError = require('../../../utils/apiError');

const createAd = async (payload) => Ad.create(payload);

const updateAd = async (id, payload) => {
  const ad = await Ad.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
  if (!ad) throw new ApiError('Ad not found', 404);
  return ad;
};

const deleteAd = async (id) => {
  const ad = await Ad.findByIdAndDelete(id);
  if (!ad) throw new ApiError('Ad not found', 404);
  return ad;
};

const getAds = async (status = 'active') => {
  const filter = status ? { status } : {};
  return Ad.find(filter).sort({ createdAt: -1 });
};

module.exports = { createAd, updateAd, deleteAd, getAds };
