const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Contact = sequelize.define('Contact', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  brandId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'brands',
      key: 'id'
    },
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
    comment: 'Brand association'
  },
  primaryBranchId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'branches',
      key: 'id'
    },
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
    comment: 'Primary/most visited branch'
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Full name (kept for backward compatibility)'
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isEmail: true
    }
  },
  mobile: {
    type: DataTypes.STRING,
    allowNull: true
  },
  gender: {
    type: DataTypes.STRING(10),
    allowNull: true,
    comment: 'Male, Female, Other'
  },
  birthday: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  anniversary: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    comment: 'Anniversary date (e.g., wedding anniversary)'
  },
  province: {
    type: DataTypes.STRING,
    allowNull: true
  },
  source: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Latest source: voice, whatsapp, email, website-booking, website-contact, website-pricelist'
  },
  communicationPreferences: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: {},
    comment: 'CP list - communication preferences (email, SMS, WhatsApp consent)'
  },
  dynamicFields: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: {},
    comment: 'Stores dynamic fields from webhook'
  },
  // Loyalty fields (to be used in Phase 3)
  loyaltyPoints: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    comment: 'Current loyalty points balance'
  },
  loyaltyTier: {
    type: DataTypes.STRING(20),
    allowNull: true,
    comment: 'Current loyalty tier'
  },
  // Calculated spend/visit fields (to be used in Phase 2)
  totalSpent: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00,
    comment: 'Total lifetime spend'
  },
  totalVisits: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    comment: 'Total number of visits/invoices'
  },
  lastVisitDate: {
    type: DataTypes.DATE,
    allowNull: true,
    comment: 'Date of last invoice/visit'
  }
}, {
  tableName: 'contacts',
  timestamps: true,
  indexes: [
    {
      unique: false,
      fields: ['email']
    },
    {
      unique: false,
      fields: ['mobile']
    },
    {
      unique: false,
      fields: ['source']
    },
    {
      fields: ['createdAt']
    },
    {
      fields: ['brandId']
    },
    {
      fields: ['primaryBranchId']
    },
    {
      fields: ['province']
    },
    {
      fields: ['loyaltyPoints']
    },
    {
      fields: ['lastVisitDate']
    }
  ],
  validate: {
    emailOrMobileRequired() {
      if (!this.email && !this.mobile) {
        throw new Error('Either email or mobile must be provided');
      }
    }
  }
});

module.exports = Contact;
