const Cart = require('../models/cart');
const Product = require('../models/product');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/appError');

// Helper function to get or initialize a single active cart
const getOrCreateCart = async () => {
  let cart = await Cart.findOne();
  if (!cart) {
    cart = await Cart.create({ items: [], totalPrice: 0 });
  }
  return cart;
};

// Helper function to recalculate the total price of a cart
const calculateTotal = async (cart) => {
  let total = 0;
  // Populate product info to read prices
  await cart.populate('items.product');
  
  for (const item of cart.items) {
    if (item.product) {
      total += item.product.price * item.quantity;
    }
  }
  cart.totalPrice = total;
  await cart.save();
};

// 1. Get Cart Content
exports.getCart = asyncHandler(async (req, res, next) => {
  const cart = await getOrCreateCart();
  await cart.populate('items.product', 'name price stock');
  res.status(200).json({ status: 'success', data: cart });
});

// 2. Add Item to Cart
exports.addToCart = asyncHandler(async (req, res, next) => {
  const { productId, quantity } = req.body;
  const qty = quantity || 1;

  const product = await Product.findById(productId);
  if (!product) {
    return next(new AppError('no product found with that ID', 404));
  }

  const cart = await getOrCreateCart();

  // Check if item already exists in cart
  const exactItemIndex = cart.items.findIndex(item => item.product.toString() === productId);

  if (exactItemIndex > -1) {
    cart.items[exactItemIndex].quantity += qty;
  } else {
    cart.items.push({ product: productId, quantity: qty });
  }

  await calculateTotal(cart);
  await cart.populate('items.product', 'name price stock');

  res.status(200).json({ status: 'success', data: cart });
});

// 3. Update Cart Item Quantity
exports.updateCartItem = asyncHandler(async (req, res, next) => {
  const { productId, quantity } = req.body;

  if (quantity < 1) {
    return next(new AppError('quantity must be at least 1. use delete to remove items.', 400));
  }

  const cart = await Cart.findOne();
  if (!cart) return next(new AppError('no cart found', 404));

  const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
  if (itemIndex === -1) {
    return next(new AppError('item not found in cart', 404));
  }

  cart.items[itemIndex].quantity = quantity;
  await calculateTotal(cart);
  await cart.populate('items.product', 'name price stock');

  res.status(200).json({ status: 'success', data: cart });
});

// 4. Remove Item from Cart
exports.removeFromCart = asyncHandler(async (req, res, next) => {
  const { id: productId } = req.params;
  const cart = await Cart.findOne();
  if (!cart) return next(new AppError('no cart found', 404));

  cart.items = cart.items.filter(item => item.product.toString() !== productId);
  
  await calculateTotal(cart);
  await cart.populate('items.product', 'name price stock');

  res.status(200).json({ status: 'success', data: cart });
});

// 5. Clear Cart Completely
exports.clearCart = asyncHandler(async (req, res, next) => {
  const cart = await Cart.findOne();
  if (cart) {
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();
  }
  res.status(200).json({ status: 'success', message: 'cart has been cleared', data: cart });
});