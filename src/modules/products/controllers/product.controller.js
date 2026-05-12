const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const productService = require('../services/product.service');
const { uploadBufferToCloudinary } = require('../../../services/image.service');

const uploadImages = async (files = []) => {
  const urls = [];
  for (const file of files) {
    const uploaded = await uploadBufferToCloudinary(file.buffer);
    urls.push(uploaded.secure_url);
  }
  return urls;
};

const create = asyncHandler(async (req, res) => {
  const imageUrls = req.files?.length ? await uploadImages(req.files) : [];
  const payload = { ...req.body, images: imageUrls };
  const data = await productService.createProduct(payload);
  return successResponse(res, 'Product created successfully', data, 201);
});

const update = asyncHandler(async (req, res) => {
  const imageUrls = req.files?.length ? await uploadImages(req.files) : undefined;
  const payload = { ...req.body };
  if (imageUrls) payload.images = imageUrls;

  const data = await productService.updateProduct(req.params.id, payload);
  return successResponse(res, 'Product updated successfully', data);
});

const remove = asyncHandler(async (req, res) => {
  const data = await productService.deleteProduct(req.params.id);
  return successResponse(res, 'Product deleted successfully', data);
});

const list = asyncHandler(async (req, res) => {
  const data = await productService.getProducts(req.query);
  return successResponse(res, 'Products fetched successfully', data);
});

const single = asyncHandler(async (req, res) => {
  const data = await productService.getProductBySlug(req.params.slug);
  return successResponse(res, 'Product fetched successfully', data);
});

module.exports = { create, update, remove, list, single };
