const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate, authorize } = require('../middleware/auth');

// Public routes
router.post('/login', authController.login);

// Protected routes
router.get('/me', authenticate, authController.getCurrentUser);

// User management routes (system_admin only)
router.get('/users', authenticate, authorize('system_admin'), authController.getUsers);
router.post('/users', authenticate, authorize('system_admin'), authController.createUser);
router.put('/users/:id', authenticate, authorize('system_admin'), authController.updateUser);
router.delete('/users/:id', authenticate, authorize('system_admin'), authController.deleteUser);

module.exports = router;
