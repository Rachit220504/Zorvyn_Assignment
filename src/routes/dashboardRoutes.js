const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middlewares/auth');
const dashboardController = require('../controllers/dashboardController');

const router = express.Router();

router.use(authenticateToken, authorizeRoles(['ADMIN', 'ANALYST']));

router.get('/summary', dashboardController.getSummary);
router.get('/categories', dashboardController.getCategories);
router.get('/recent', dashboardController.getRecent);

module.exports = router;
