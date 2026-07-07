const express = require('express');
const cartController = require('../controllers/cartController');
const router = express.Router();

router
  .route('/')
  .get(cartController.getCart)
  .post(cartController.addToCart)
  .put(cartController.updateCartItem)
  .delete(cartController.clearCart);

router.route('/:id').delete(cartController.removeFromCart);

module.exports = router;