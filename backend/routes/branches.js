const express = require('express');
const router = express.Router();
const branchController = require('../controllers/branchController');
const { authenticate, authorize } = require('../middleware/auth');

// All branch routes require authentication
// GET routes available to all authenticated users
// CREATE/UPDATE/DELETE restricted to system_admin

router.get('/', authenticate, branchController.getBranches);
router.get('/brand/:brandId', authenticate, branchController.getBranchesByBrand);
router.get('/:id', authenticate, branchController.getBranch);
router.post('/', authenticate, authorize('system_admin'), branchController.createBranch);
router.put('/:id', authenticate, authorize('system_admin'), branchController.updateBranch);
router.delete('/:id', authenticate, authorize('system_admin'), branchController.deleteBranch);

module.exports = router;
