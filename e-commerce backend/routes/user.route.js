const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

const { verifyToken } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

router.get('/', verifyToken, authorize('admin', 'superAdmin'), userController.getAllUsers);


router.patch('/update-role/:userId', verifyToken, authorize('superAdmin'), userController.updateUserRole);


router.get('/:id', verifyToken, authorize('admin', 'superAdmin'), userController.getUserById);


router.delete('/:userId', verifyToken, authorize('admin', 'superAdmin'), userController.deleteUser);



module.exports = router;
