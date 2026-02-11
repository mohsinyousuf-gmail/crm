const express = require('express');
const router = express.Router();
const brandController = require('../controllers/brandController');
const { authenticate, authorize } = require('../middleware/auth');

// All brand routes require authentication
// GET routes available to all authenticated users
// CREATE/UPDATE/DELETE restricted to system_admin

router.get('/', authenticate, brandController.getBrands);
router.get('/:id', authenticate, brandController.getBrand);
router.post('/', authenticate, authorize('system_admin'), brandController.createBrand);
router.put('/:id', authenticate, authorize('system_admin'), brandController.updateBrand);
router.delete('/:id', authenticate, authorize('system_admin'), brandController.deleteBrand);

module.exports = router;
