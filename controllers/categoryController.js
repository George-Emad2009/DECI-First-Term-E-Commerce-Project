const Category = require('../models/category');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/appError');

// Create Category
exports.createCategory = asyncHandler(async (req, res, next) => {
  const newCategory = await Category.create(req.body);
  res.status(201).json({ status: 'success', data: newCategory });
});

// Get All Categories
exports.getAllCategories = asyncHandler(async (req, res, next) => {
  const categories = await Category.find();
  res.status(200).json({ status: 'success', results: categories.length, data: categories });
});

// Get Single Category
exports.getCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    return next(new AppError('No category found with that ID', 404));
  }
  res.status(200).json({ status: 'success', data: category });
});

// Update Category
exports.updateCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // Return the updated document instead of the old one
    runValidators: true // Enforce schema validations on update
  });
  if (!category) {
    return next(new AppError('No category found with that ID', 404));
  }
  res.status(200).json({ status: 'success', data: category });
});

// Delete Category
exports.deleteCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) {
    return next(next(new AppError('No category found with that ID', 404)));
  }
  res.status(204).json({ status: 'success', data: null });
});