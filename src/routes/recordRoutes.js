const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middlewares/auth');
const recordController = require('../controllers/recordController');

const router = express.Router();

router.use(authenticateToken);

router.post('/', authorizeRoles(['ADMIN']), recordController.createRecord);
router.get('/', authorizeRoles(['ADMIN', 'ANALYST', 'VIEWER']), recordController.getRecords);
router.put('/:id', authorizeRoles(['ADMIN']), recordController.updateRecord);
router.delete('/:id', authorizeRoles(['ADMIN']), recordController.deleteRecord);

module.exports = router;
