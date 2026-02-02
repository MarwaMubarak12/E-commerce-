const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cart.controller');
const { verifyToken } = require('../controllers/auth.controller');


router.post('/add', verifyToken, cartController.addToCart);
router.get('/', verifyToken, cartController.getCart);
router.delete('/clear', verifyToken, cartController.clearCart);

router.delete('/remove/:itemId', verifyToken, cartController.removeFromCart);
router.put('/update', verifyToken, cartController.updateQuantity);

module.exports = router;