const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { authenticate } = require('../middleware/auth');

// All contact routes require authentication
router.get('/', authenticate, contactController.getContacts);
router.get('/filter-options', authenticate, contactController.getFilterOptions);
router.get('/export', authenticate, contactController.exportContacts);
router.get('/:id', authenticate, contactController.getContact);
router.put('/:id', authenticate, contactController.updateContact);

module.exports = router;
