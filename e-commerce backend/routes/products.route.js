const express = require('express');
const router = express.Router();
const productCtrl = require('../controllers/products.controller');
const { verifyToken} = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');


router.get('/', productCtrl.getProducts);
router.get('/:id', productCtrl.getProduct);

router.post('/', verifyToken, authorize('admin', 'superAdmin'), productCtrl.createProduct);
router.patch('/:id', verifyToken, authorize('admin', 'superAdmin'), productCtrl.updateProduct);
router.delete('/:id', verifyToken, authorize('admin', 'superAdmin'), productCtrl.deleteProduct);

module.exports = router;