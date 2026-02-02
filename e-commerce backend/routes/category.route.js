const express = require('express');
const router = express.Router();

const categoryCtrl = require('../controllers/category.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');


router.post('/', verifyToken, authorize('admin', 'superAdmin'), categoryCtrl.addCat);

router.get('/main', categoryCtrl.getAllMain);
router.get('/subs/:parentId', categoryCtrl.getSubs);

module.exports = router;