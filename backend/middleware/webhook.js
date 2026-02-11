const validateWebhookApiKey = (req, res, next) => {
  try {
    const apiKey = req.header('X-API-Key');

    if (!apiKey) {
      return res.status(401).json({ error: 'API key required' });
    }

    // Check against known API keys
    const validApiKeys = {
      [process.env.API_KEY_YAXXA]: 'voice',
      [process.env.API_KEY_WOTNOT]: 'whatsapp'
    };

    const source = validApiKeys[apiKey];

    if (!source) {
      return res.status(401).json({ error: 'Invalid API key' });
    }

    // Attach source to request for later use
    req.webhookSource = source;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid API key' });
  }
};

module.exports = { validateWebhookApiKey };
