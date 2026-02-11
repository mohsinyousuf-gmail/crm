const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ContactHistory = sequelize.define('ContactHistory', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  contactId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'contacts',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  source: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Source of this touchpoint: voice, whatsapp, email, etc.'
  },
  data: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: {},
    comment: 'Data received from this touchpoint'
  },
  touchpointDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'contact_history',
  timestamps: true,
  indexes: [
    {
      fields: ['contactId']
    },
    {
      fields: ['source']
    },
    {
      fields: ['touchpointDate']
    }
  ]
});

module.exports = ContactHistory;
