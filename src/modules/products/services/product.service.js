const Product = require('../models/product.model');
const createSlug = require('../../../utils/slug');
const buildPagination = require('../../../utils/pagination');
const buildSearchFilter = require('../../../utils/search');
const ApiError = require('../../../utils/apiError');

const createProduct = async (payload) => {
  const slug = createSlug(payload.name);
  const exists = await Product.findOne({ slug });
  if (exists) {
    throw new ApiError('Product slug already exists', 409);
  }

  return Product.create({ ...payload, slug });
};

const updateProduct = async (id, payload) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new ApiError('Product not found', 404);
  }

  if (payload.name && payload.name !== product.name) {
    payload.slug = createSlug(payload.name);
  }

  Object.assign(product, payload);
  await product.save();
  return product;
};

const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw new ApiError('Product not found', 404);
  }
  return product;
};

const getProductBySlug = async (slug) => {
  const product = await Product.findOne({ slug });
  if (!product) {
    throw new ApiError('Product not found', 404);
  }
  return product;
};

const getProducts = async (query) => {
  const { page, limit, skip } = buildPagination(query);

  const filter = {
    ...(query.category ? { category: query.category } : {}),
    ...(query.featured ? { featured: query.featured === 'true' } : {}),
    ...(query.status ? { status: query.status } : {})
  };

  const searchFilter = buildSearchFilter(query.search, ['name', 'description', 'category']);
  const finalFilter = { ...filter, ...searchFilter };

  const sortField = query.sortBy || 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

  const [items, total] = await Promise.all([
    Product.find(finalFilter).sort({ [sortField]: sortOrder }).skip(skip).limit(limit),
    Product.countDocuments(finalFilter)
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
};

module.exports = {
  createProduct,
  updateProduct,
  deleteProduct,
  getProducts,
  getProductBySlug
};
