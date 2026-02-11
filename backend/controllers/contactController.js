const { Contact, ContactHistory, Brand, Branch } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

// Get contacts with filtering and pagination
const getContacts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 25,
      search = '',
      source = '',
      dateFrom = '',
      dateTo = '',
      callOutcome = '',
      agent = '',
      brandId = '',
      branchId = '',
      province = ''
    } = req.query;

    const offset = (parseInt(page) - 1) * parseInt(limit);

    // Build where clause
    const where = {};

    // Search by name, email, or mobile
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
        { mobile: { [Op.iLike]: `%${search}%` } }
      ];
    }

    // Filter by brand
    if (brandId) {
      where.brandId = brandId;
    }

    // Filter by branch
    if (branchId) {
      where.primaryBranchId = branchId;
    }

    // Filter by province
    if (province) {
      where.province = province;
    }

    // Filter by source
    if (source) {
      where.source = source;
    }

    // Filter by date range
    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) {
        where.createdAt[Op.gte] = new Date(dateFrom);
      }
      if (dateTo) {
        where.createdAt[Op.lte] = new Date(dateTo);
      }
    }

    // Filter by call outcome (in dynamic fields)
    if (callOutcome) {
      where[Op.and] = where[Op.and] || [];
      where[Op.and].push(
        sequelize.where(
          sequelize.cast(sequelize.json('dynamicFields.call_outcome'), 'text'),
          callOutcome
        )
      );
    }

    // Filter by agent (in dynamic fields)
    if (agent) {
      where[Op.and] = where[Op.and] || [];
      where[Op.and].push(
        sequelize.where(
          sequelize.cast(sequelize.json('dynamicFields.agent'), 'text'),
          agent
        )
      );
    }

    const { count, rows: contacts } = await Contact.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: ContactHistory,
          as: 'history',
          attributes: ['id', 'source', 'touchpointDate'],
          limit: 1,
          order: [['touchpointDate', 'DESC']]
        },
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'code'],
          required: false
        },
        {
          model: Branch,
          as: 'primaryBranch',
          attributes: ['id', 'name', 'code', 'city', 'province'],
          required: false
        }
      ]
    });

    res.json({
      contacts,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ error: 'Server error fetching contacts' });
  }
};

// Get single contact with full history
const getContact = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await Contact.findByPk(id, {
      include: [
        {
          model: ContactHistory,
          as: 'history',
          order: [['touchpointDate', 'DESC']]
        },
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'code'],
          required: false
        },
        {
          model: Branch,
          as: 'primaryBranch',
          attributes: ['id', 'name', 'code', 'city', 'province'],
          required: false
        }
      ]
    });

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    res.json({ contact });
  } catch (error) {
    console.error('Get contact error:', error);
    res.status(500).json({ error: 'Server error fetching contact' });
  }
};

// Update contact
const updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, mobile } = req.body;

    const contact = await Contact.findByPk(id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    // Validate that at least email or mobile exists
    const updatedEmail = email !== undefined ? email : contact.email;
    const updatedMobile = mobile !== undefined ? mobile : contact.mobile;

    if (!updatedEmail && !updatedMobile) {
      return res.status(400).json({ error: 'Either email or mobile must be provided' });
    }

    // Update fields
    if (name !== undefined) contact.name = name;
    if (email !== undefined) contact.email = email;
    if (mobile !== undefined) contact.mobile = mobile;

    await contact.save();

    res.json({ contact });
  } catch (error) {
    console.error('Update contact error:', error);
    res.status(500).json({ error: 'Server error updating contact' });
  }
};

// Export contacts (emails only)
const exportContacts = async (req, res) => {
  try {
    const {
      search = '',
      source = '',
      dateFrom = '',
      dateTo = '',
      callOutcome = '',
      agent = ''
    } = req.query;

    // Build where clause (same as getContacts)
    const where = {};

    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
        { mobile: { [Op.iLike]: `%${search}%` } }
      ];
    }

    if (source) {
      where.source = source;
    }

    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) where.createdAt[Op.gte] = new Date(dateFrom);
      if (dateTo) where.createdAt[Op.lte] = new Date(dateTo);
    }

    if (callOutcome) {
      where[Op.and] = where[Op.and] || [];
      where[Op.and].push(
        sequelize.where(
          sequelize.cast(sequelize.json('dynamicFields.call_outcome'), 'text'),
          callOutcome
        )
      );
    }

    if (agent) {
      where[Op.and] = where[Op.and] || [];
      where[Op.and].push(
        sequelize.where(
          sequelize.cast(sequelize.json('dynamicFields.agent'), 'text'),
          agent
        )
      );
    }

    // Only get contacts with emails
    where.email = { [Op.ne]: null };

    const contacts = await Contact.findAll({
      where,
      attributes: ['email'],
      order: [['createdAt', 'DESC']]
    });

    // Create CSV content
    const csvContent = 'email\n' + contacts.map(c => c.email).join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=contacts-export.csv');
    res.send(csvContent);
  } catch (error) {
    console.error('Export contacts error:', error);
    res.status(500).json({ error: 'Server error exporting contacts' });
  }
};

// Get filter options (for dropdowns)
const getFilterOptions = async (req, res) => {
  try {
    // Get unique sources
    const sources = await Contact.findAll({
      attributes: [[sequelize.fn('DISTINCT', sequelize.col('source')), 'source']],
      raw: true
    });

    // Get unique call outcomes from dynamic fields
    const callOutcomes = await sequelize.query(
      `SELECT DISTINCT dynamicFields->>'call_outcome' as call_outcome
       FROM contacts
       WHERE dynamicFields->>'call_outcome' IS NOT NULL`,
      { type: sequelize.QueryTypes.SELECT }
    );

    // Get unique agents from dynamic fields
    const agents = await sequelize.query(
      `SELECT DISTINCT dynamicFields->>'agent' as agent
       FROM contacts
       WHERE dynamicFields->>'agent' IS NOT NULL`,
      { type: sequelize.QueryTypes.SELECT }
    );

    // Get unique provinces
    const provinces = await Contact.findAll({
      attributes: [[sequelize.fn('DISTINCT', sequelize.col('province')), 'province']],
      where: { province: { [Op.ne]: null } },
      raw: true
    });

    // Get all active brands
    const brands = await Brand.findAll({
      where: { isActive: true },
      attributes: ['id', 'name', 'code'],
      order: [['name', 'ASC']]
    });

    // Get all active branches
    const branches = await Branch.findAll({
      where: { isActive: true },
      attributes: ['id', 'name', 'code', 'brandId', 'province'],
      include: [{
        model: Brand,
        as: 'brand',
        attributes: ['name']
      }],
      order: [['name', 'ASC']]
    });

    res.json({
      sources: sources.map(s => s.source),
      callOutcomes: callOutcomes.map(c => c.call_outcome),
      agents: agents.map(a => a.agent),
      provinces: provinces.map(p => p.province),
      brands: brands,
      branches: branches
    });
  } catch (error) {
    console.error('Get filter options error:', error);
    res.status(500).json({ error: 'Server error fetching filter options' });
  }
};

module.exports = {
  getContacts,
  getContact,
  updateContact,
  exportContacts,
  getFilterOptions
};
