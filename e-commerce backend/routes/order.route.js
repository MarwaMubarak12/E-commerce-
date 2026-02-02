const express = require('express');
const router = express.Router();
const orderCtrl = require('../controllers/order.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

router.post('/', verifyToken, orderCtrl.createOrder);

router.get('/my-orders', verifyToken, orderCtrl.getMyOrders);

router.post('/refund/:id', verifyToken, orderCtrl.requestRefund);

router.patch('/status/:id', verifyToken, authorize('admin', 'superAdmin'), orderCtrl.updateStatus);

router.get('/', verifyToken, authorize('admin', 'superAdmin'), orderCtrl.getAllOrders);

module.exports = router;