const express = require('express');
const router = express.Router();
const webhookController = require('../controllers/webhookController');
const { validateWebhookApiKey } = require('../middleware/webhook');

// Webhook endpoint - requires API key authentication
router.post('/', validateWebhookApiKey, webhookController.receiveWebhook);

module.exports = router;
