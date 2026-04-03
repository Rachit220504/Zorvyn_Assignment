const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middlewares/auth');
const userController = require('../controllers/userController');

const router = express.Router();

// All user routes require authentication and ADMIN role
router.use(authenticateToken, authorizeRoles(['ADMIN']));

router.post('/', userController.createUser);
router.get('/', userController.getAllUsers);
router.patch('/:id/status', userController.updateUserStatus);
router.patch('/:id/role', userController.updateUserRole);

module.exports = router;
