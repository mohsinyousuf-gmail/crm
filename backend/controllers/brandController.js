const { Brand, Branch } = require('../models');

// Get all brands
const getBrands = async (req, res) => {
  try {
    const brands = await Brand.findAll({
      where: { isActive: true },
      include: [{
        model: Branch,
        as: 'branches',
        where: { isActive: true },
        required: false // LEFT JOIN to include brands without branches
      }],
      order: [['name', 'ASC']]
    });

    res.json({ brands });
  } catch (error) {
    console.error('Get brands error:', error);
    res.status(500).json({ error: 'Server error fetching brands' });
  }
};

// Get single brand
const getBrand = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findOne({
      where: { id, isActive: true },
      include: [{
        model: Branch,
        as: 'branches',
        where: { isActive: true },
        required: false
      }]
    });

    if (!brand) {
      return res.status(404).json({ error: 'Brand not found' });
    }

    res.json({ brand });
  } catch (error) {
    console.error('Get brand error:', error);
    res.status(500).json({ error: 'Server error fetching brand' });
  }
};

// Create brand
const createBrand = async (req, res) => {
  try {
    const { name, code, settings } = req.body;

    // Validation
    if (!name || !code) {
      return res.status(400).json({ error: 'Name and code are required' });
    }

    // Check if code already exists
    const existing = await Brand.findOne({ where: { code } });
    if (existing) {
      return res.status(400).json({ error: 'Brand code already exists' });
    }

    const brand = await Brand.create({
      name,
      code,
      settings: settings || {}
    });

    res.status(201).json({ brand });
  } catch (error) {
    console.error('Create brand error:', error);
    res.status(500).json({ error: 'Server error creating brand' });
  }
};

// Update brand
const updateBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, settings, isActive } = req.body;

    const brand = await Brand.findByPk(id);

    if (!brand) {
      return res.status(404).json({ error: 'Brand not found' });
    }

    // If updating code, check uniqueness
    if (code && code !== brand.code) {
      const existing = await Brand.findOne({ where: { code } });
      if (existing) {
        return res.status(400).json({ error: 'Brand code already exists' });
      }
    }

    // Update fields
    if (name !== undefined) brand.name = name;
    if (code !== undefined) brand.code = code;
    if (settings !== undefined) brand.settings = settings;
    if (isActive !== undefined) brand.isActive = isActive;

    await brand.save();

    res.json({ brand });
  } catch (error) {
    console.error('Update brand error:', error);
    res.status(500).json({ error: 'Server error updating brand' });
  }
};

// Delete (deactivate) brand
const deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findByPk(id);

    if (!brand) {
      return res.status(404).json({ error: 'Brand not found' });
    }

    // Soft delete
    brand.isActive = false;
    await brand.save();

    res.json({ message: 'Brand deactivated successfully' });
  } catch (error) {
    console.error('Delete brand error:', error);
    res.status(500).json({ error: 'Server error deleting brand' });
  }
};

module.exports = {
  getBrands,
  getBrand,
  createBrand,
  updateBrand,
  deleteBrand
};
