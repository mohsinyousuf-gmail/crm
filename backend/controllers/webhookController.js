const { Contact, ContactHistory } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

// Main webhook endpoint
const receiveWebhook = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const webhookData = req.body;
    const source = req.webhookSource; // Set by webhook middleware

    // Validate required fields
    const { name, email, mobile, ...dynamicFields } = webhookData;

    if (!email && !mobile) {
      await transaction.rollback();
      return res.status(400).json({ error: 'Either email or mobile is required' });
    }

    // Find existing contact by email or mobile
    let contact = null;
    const whereCondition = [];

    if (email) {
      whereCondition.push({ email });
    }
    if (mobile) {
      whereCondition.push({ mobile });
    }

    if (whereCondition.length > 0) {
      contact = await Contact.findOne({
        where: {
          [Op.or]: whereCondition
        },
        transaction
      });
    }

    if (contact) {
      // Update existing contact with latest data
      if (name) contact.name = name;
      if (email) contact.email = email;
      if (mobile) contact.mobile = mobile;
      contact.source = source; // Update to latest source

      // Merge dynamic fields
      contact.dynamicFields = {
        ...contact.dynamicFields,
        ...dynamicFields
      };

      await contact.save({ transaction });
    } else {
      // Create new contact
      contact = await Contact.create({
        name: name || null,
        email: email || null,
        mobile: mobile || null,
        source,
        dynamicFields
      }, { transaction });
    }

    // Create history entry for this touchpoint
    await ContactHistory.create({
      contactId: contact.id,
      source,
      data: webhookData,
      touchpointDate: new Date()
    }, { transaction });

    await transaction.commit();

    res.status(201).json({
      success: true,
      message: 'Webhook data received successfully',
      contactId: contact.id
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Webhook error:', error);
    res.status(500).json({
      error: 'Server error processing webhook',
      details: error.message
    });
  }
};

module.exports = {
  receiveWebhook
};
