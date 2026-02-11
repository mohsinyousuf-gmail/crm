const { Branch, Brand } = require('../models');

// Get all branches (optionally filtered by brandId)
const getBranches = async (req, res) => {
  try {
    const { brandId } = req.query;

    const where = { isActive: true };
    if (brandId) {
      where.brandId = brandId;
    }

    const branches = await Branch.findAll({
      where,
      include: [{
        model: Brand,
        as: 'brand',
        attributes: ['id', 'name', 'code']
      }],
      order: [['name', 'ASC']]
    });

    res.json({ branches });
  } catch (error) {
    console.error('Get branches error:', error);
    res.status(500).json({ error: 'Server error fetching branches' });
  }
};

// Get branches by brand ID
const getBranchesByBrand = async (req, res) => {
  try {
    const { brandId } = req.params;

    const branches = await Branch.findAll({
      where: { brandId, isActive: true },
      order: [['name', 'ASC']]
    });

    res.json({ branches });
  } catch (error) {
    console.error('Get branches by brand error:', error);
    res.status(500).json({ error: 'Server error fetching branches' });
  }
};

// Get single branch
const getBranch = async (req, res) => {
  try {
    const { id } = req.params;

    const branch = await Branch.findOne({
      where: { id, isActive: true },
      include: [{
        model: Brand,
        as: 'brand',
        attributes: ['id', 'name', 'code']
      }]
    });

    if (!branch) {
      return res.status(404).json({ error: 'Branch not found' });
    }

    res.json({ branch });
  } catch (error) {
    console.error('Get branch error:', error);
    res.status(500).json({ error: 'Server error fetching branch' });
  }
};

// Create branch
const createBranch = async (req, res) => {
  try {
    const { brandId, name, code, province, city, address, settings } = req.body;

    // Validation
    if (!brandId || !name || !code) {
      return res.status(400).json({ error: 'Brand ID, name, and code are required' });
    }

    // Check if brand exists
    const brand = await Brand.findByPk(brandId);
    if (!brand) {
      return res.status(400).json({ error: 'Brand not found' });
    }

    // Check if code already exists
    const existing = await Branch.findOne({ where: { code } });
    if (existing) {
      return res.status(400).json({ error: 'Branch code already exists' });
    }

    const branch = await Branch.create({
      brandId,
      name,
      code,
      province,
      city,
      address,
      settings: settings || {}
    });

    // Include brand in response
    await branch.reload({
      include: [{
        model: Brand,
        as: 'brand',
        attributes: ['id', 'name', 'code']
      }]
    });

    res.status(201).json({ branch });
  } catch (error) {
    console.error('Create branch error:', error);
    res.status(500).json({ error: 'Server error creating branch' });
  }
};

// Update branch
const updateBranch = async (req, res) => {
  try {
    const { id } = req.params;
    const { brandId, name, code, province, city, address, settings, isActive } = req.body;

    const branch = await Branch.findByPk(id);

    if (!branch) {
      return res.status(404).json({ error: 'Branch not found' });
    }

    // If updating brandId, check if brand exists
    if (brandId && brandId !== branch.brandId) {
      const brand = await Brand.findByPk(brandId);
      if (!brand) {
        return res.status(400).json({ error: 'Brand not found' });
      }
    }

    // If updating code, check uniqueness
    if (code && code !== branch.code) {
      const existing = await Branch.findOne({ where: { code } });
      if (existing) {
        return res.status(400).json({ error: 'Branch code already exists' });
      }
    }

    // Update fields
    if (brandId !== undefined) branch.brandId = brandId;
    if (name !== undefined) branch.name = name;
    if (code !== undefined) branch.code = code;
    if (province !== undefined) branch.province = province;
    if (city !== undefined) branch.city = city;
    if (address !== undefined) branch.address = address;
    if (settings !== undefined) branch.settings = settings;
    if (isActive !== undefined) branch.isActive = isActive;

    await branch.save();

    // Include brand in response
    await branch.reload({
      include: [{
        model: Brand,
        as: 'brand',
        attributes: ['id', 'name', 'code']
      }]
    });

    res.json({ branch });
  } catch (error) {
    console.error('Update branch error:', error);
    res.status(500).json({ error: 'Server error updating branch' });
  }
};

// Delete (deactivate) branch
const deleteBranch = async (req, res) => {
  try {
    const { id } = req.params;

    const branch = await Branch.findByPk(id);

    if (!branch) {
      return res.status(404).json({ error: 'Branch not found' });
    }

    // Soft delete
    branch.isActive = false;
    await branch.save();

    res.json({ message: 'Branch deactivated successfully' });
  } catch (error) {
    console.error('Delete branch error:', error);
    res.status(500).json({ error: 'Server error deleting branch' });
  }
};

module.exports = {
  getBranches,
  getBranchesByBrand,
  getBranch,
  createBranch,
  updateBranch,
  deleteBranch
};
