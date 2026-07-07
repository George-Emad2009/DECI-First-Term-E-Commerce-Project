const Product = require('../models/product');
const Category = require('../models/category');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/appError');

// Create Product (with Category Validation)
exports.createProduct = asyncHandler(async (req, res, next) => {
  // Check if the provided category actually exists
  const categoryExists = await Category.findById(req.body.category);
  if (!categoryExists) {
    return next(new AppError('the specified category does not exist', 400));
  }

  const newProduct = await Product.create(req.body);
  res.status(201).json({ status: 'success', data: newProduct });
});

// Get All Products (with Dynamic Filtering & Population)
exports.getAllProducts = asyncHandler(async (req, res, next) => {
  // Build a dynamic query object based on incoming URL query parameters
  let queryObj = {};

  // Filter by category ID
  if (req.query.category) {
    queryObj.category = req.query.category;
  }

  // Filter by price range (Min / Max)
  if (req.query.minPrice || req.query.maxPrice) {
    queryObj.price = {};
    if (req.query.minPrice) queryObj.price.$gte = Number(req.query.minPrice); // Greater than or equal to
    if (req.query.maxPrice) queryObj.price.$lte = Number(req.query.maxPrice); // Less than or equal to
  }

  // Execute query and populate category details (excluding __v field)
  const products = await Product.find(queryObj).populate('category', '-__v');

  res.status(200).json({
    status: 'success',
    results: products.length,
    data: products
  });
});

// Get Single Product
exports.getProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id).populate('category', '-__v');
  if (!product) {
    return next(new AppError('no product found with that ID', 404));
  }
  res.status(200).json({ status: 'success', data: product });
});

// Update Product
exports.updateProduct = asyncHandler(async (req, res, next) => {
  // If they are updating the category, validate it first
  if (req.body.category) {
    const categoryExists = await Category.findById(req.body.category);
    if (!categoryExists) {
      return next(new AppError('the specified category does not exist', 400));
    }
  }

  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!product) {
    return next(new AppError('no product found with that ID', 404));
  }
  res.status(200).json({ status: 'success', data: product });
});

// Delete Product
exports.deleteProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return next(new AppError('no product found with that ID', 404));
  }
  res.status(204).json({ status: 'success', data: null });
});