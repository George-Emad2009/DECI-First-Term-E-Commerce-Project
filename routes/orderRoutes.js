const express = require('express');
const orderController = require('../controllers/orderController');
const router = express.Router();

router
  .route('/')
  .get(orderController.getAllOrders)
  .post(orderController.checkoutOrder);

router.route('/:id').put(orderController.updateOrderStatus);

module.exports = router;