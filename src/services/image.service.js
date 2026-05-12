const cloudinary = require('../config/cloudinary');
const ApiError = require('../utils/apiError');

const uploadBufferToCloudinary = async (buffer, folder = 'perfume-house/products') => {
  if (!cloudinary.config().cloud_name) {
    throw new ApiError('Cloudinary is not configured', 500);
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder }, (error, result) => {
      if (error) {
        reject(error);
      } else {
        resolve(result);
      }
    });

    stream.end(buffer);
  });
};

module.exports = { uploadBufferToCloudinary };
