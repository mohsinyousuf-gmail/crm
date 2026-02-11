const User = require('./User');
const Brand = require('./Brand');
const Branch = require('./Branch');
const Contact = require('./Contact');
const ContactHistory = require('./ContactHistory');

// Brand -> Branch relationships
Brand.hasMany(Branch, {
  foreignKey: 'brandId',
  as: 'branches'
});

Branch.belongsTo(Brand, {
  foreignKey: 'brandId',
  as: 'brand'
});

// Brand -> Contact relationships
Brand.hasMany(Contact, {
  foreignKey: 'brandId',
  as: 'contacts'
});

Contact.belongsTo(Brand, {
  foreignKey: 'brandId',
  as: 'brand'
});

// Branch -> Contact relationships (primary branch)
Branch.hasMany(Contact, {
  foreignKey: 'primaryBranchId',
  as: 'primaryContacts'
});

Contact.belongsTo(Branch, {
  foreignKey: 'primaryBranchId',
  as: 'primaryBranch'
});

// Brand -> User relationships
Brand.hasMany(User, {
  foreignKey: 'brandId',
  as: 'users'
});

User.belongsTo(Brand, {
  foreignKey: 'brandId',
  as: 'brand'
});

// Branch -> User relationships
Branch.hasMany(User, {
  foreignKey: 'branchId',
  as: 'users'
});

User.belongsTo(Branch, {
  foreignKey: 'branchId',
  as: 'branch'
});

// Contact -> ContactHistory relationships
Contact.hasMany(ContactHistory, {
  foreignKey: 'contactId',
  as: 'history'
});

ContactHistory.belongsTo(Contact, {
  foreignKey: 'contactId',
  as: 'contact'
});

module.exports = {
  User,
  Brand,
  Branch,
  Contact,
  ContactHistory
};
