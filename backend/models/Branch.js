const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Branch = sequelize.define('Branch', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  brandId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'brands',
      key: 'id'
    },
    onDelete: 'RESTRICT', // Don't allow deleting brand if branches exist
    onUpdate: 'CASCADE'
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  code: {
    type: DataTypes.STRING(10),
    allowNull: false,
    unique: true,
    comment: 'Short code for the branch (e.g., UMH, DUR, JHB)'
  },
  province: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Province/state where branch is located'
  },
  city: {
    type: DataTypes.STRING,
    allowNull: true
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  settings: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: {},
    comment: 'Branch-specific settings'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'branches',
  timestamps: true,
  indexes: [
    {
      fields: ['brandId']
    },
    {
      unique: true,
      fields: ['code']
    },
    {
      fields: ['province']
    },
    {
      fields: ['isActive']
    }
  ]
});

module.exports = Branch;
