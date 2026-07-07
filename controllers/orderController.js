const Order = require('../models/order');
const Cart = require('../models/cart');
const Product = require('../models/product');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/appError');

// 1. Create Checkout Order from Cart Content
exports.checkoutOrder = asyncHandler(async (req, res, next) => {
  const cart = await Cart.findOne().populate('items.product');
  
  if (!cart || cart.items.length === 0) {
    return next(new AppError('cannot checkout an empty cart', 400));
  }

  const orderItems = [];

  // Step A: Validate stock availability across all items first
  for (const item of cart.items) {
    const product = item.product;
    if (!product) {
      return next(new AppError('one or more products in your cart no longer exist', 404));
    }

    if (product.stock < item.quantity) {
      return next(new AppError(`insufficient stock for product: ${product.name}. available stock: ${product.stock}`, 400));
    }
  }

  // Step B: Deduct product stock allocations and structure items
  for (const item of cart.items) {
    const product = item.product;
    
    product.stock -= item.quantity;
    await product.save();

    orderItems.push({
      product: product._id,
      quantity: item.quantity,
      priceAtPurchase: product.price
    });
  }

  // Step C: Save historical order records
  const newOrder = await Order.create({
    items: orderItems,
    totalAmount: cart.totalPrice,
    status: 'pending'
  });

  // Step D: Empty out operational active cart
  cart.items = [];
  cart.totalPrice = 0;
  await cart.save();

  res.status(201).json({
    status: 'success',
    message: 'order placed successfully',
    data: newOrder
  });
});

// 2. Get Order History Trace logs
exports.getAllOrders = asyncHandler(async (req, res, next) => {
  const orders = await Order.find().populate('items.product', 'name price');
  res.status(200).json({ status: 'success', results: orders.length, data: orders });
});

// 3. Update Order Delivery State Logs
exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    return next(new AppError('no order trace found with that ID', 404));
  }

  res.status(200).json({ status: 'success', data: order });
});