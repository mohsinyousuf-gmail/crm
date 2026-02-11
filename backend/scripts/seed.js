require('dotenv').config();
const sequelize = require('../config/database');
const { User, Brand, Branch, Contact, ContactHistory } = require('../models');

const mockNames = [
  'John Smith', 'Sarah Johnson', 'Michael Williams', 'Emily Brown', 'David Jones',
  'Jessica Davis', 'Christopher Miller', 'Ashley Wilson', 'Matthew Moore', 'Amanda Taylor',
  'Daniel Anderson', 'Jennifer Thomas', 'James Jackson', 'Elizabeth White', 'Robert Harris',
  'Linda Martin', 'Joseph Thompson', 'Patricia Garcia', 'Charles Martinez', 'Barbara Robinson',
  'Thomas Clark', 'Susan Rodriguez', 'Richard Lewis', 'Karen Lee', 'Paul Walker',
  'Nancy Hall', 'Mark Allen', 'Lisa Young', 'Donald Hernandez', 'Betty King',
  'Steven Wright', 'Helen Lopez', 'Kenneth Hill', 'Margaret Scott', 'Edward Green',
  'Sandra Adams', 'Brian Baker', 'Donna Nelson', 'Ronald Carter', 'Carol Mitchell',
  'Anthony Perez', 'Michelle Roberts', 'Kevin Turner', 'Laura Phillips', 'Jason Campbell',
  'Sarah Parker', 'Jeffrey Evans', 'Kimberly Edwards', 'Ryan Collins', 'Deborah Stewart'
];

const callOutcomes = ['answered', 'no_answer', 'busy', 'voicemail', 'callback_requested'];
const agents = ['Agent Smith', 'Agent Johnson', 'Agent Williams', 'Agent Brown', 'Agent Davis'];
const sources = ['voice', 'whatsapp'];
const genders = ['Male', 'Female', 'Other'];

// Generate random date within last 90 days
const randomDate = (start, end) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');

    // Sync database
    await sequelize.sync({ force: true });
    console.log('✓ Database synchronized');

    // Create brands (3 brands for your spa business)
    const brand1 = await Brand.create({
      name: 'Spa Brand 1',
      code: 'SB1',
      settings: { color: '#4F46E5', logo: 'brand1-logo.png' }
    });

    const brand2 = await Brand.create({
      name: 'Spa Brand 2',
      code: 'SB2',
      settings: { color: '#0891B2', logo: 'brand2-logo.png' }
    });

    const brand3 = await Brand.create({
      name: 'Spa Brand 3',
      code: 'SB3',
      settings: { color: '#059669', logo: 'brand3-logo.png' }
    });

    console.log('✓ 3 brands created');

    // Create branches (mix across brands)
    const branches = [];

    // Brand 1 branches
    branches.push(await Branch.create({
      brandId: brand1.id,
      name: 'Umhlanga',
      code: 'UMH',
      province: 'KwaZulu-Natal',
      city: 'Durban',
      address: '123 Umhlanga Rocks Drive'
    }));

    branches.push(await Branch.create({
      brandId: brand1.id,
      name: 'Ballito',
      code: 'BAL',
      province: 'KwaZulu-Natal',
      city: 'Ballito',
      address: '456 Ballito Drive'
    }));

    // Brand 2 branches
    branches.push(await Branch.create({
      brandId: brand2.id,
      name: 'Sandton',
      code: 'SDN',
      province: 'Gauteng',
      city: 'Johannesburg',
      address: '789 Sandton Drive'
    }));

    branches.push(await Branch.create({
      brandId: brand2.id,
      name: 'Rosebank',
      code: 'RSB',
      province: 'Gauteng',
      city: 'Johannesburg',
      address: '321 Oxford Road'
    }));

    // Brand 3 branches
    branches.push(await Branch.create({
      brandId: brand3.id,
      name: 'Cape Town CBD',
      code: 'CPT',
      province: 'Western Cape',
      city: 'Cape Town',
      address: '111 Long Street'
    }));

    branches.push(await Branch.create({
      brandId: brand3.id,
      name: 'Stellenbosch',
      code: 'STB',
      province: 'Western Cape',
      city: 'Stellenbosch',
      address: '222 Dorp Street'
    }));

    console.log('✓ 6 branches created across 3 brands');

    // Create admin user (access to all brands)
    const adminUser = await User.create({
      name: 'System Admin',
      email: 'admin@crm.com',
      password: 'admin123',
      role: 'system_admin',
      brandId: null, // null = all brands
      branchId: null // null = all branches
    });
    console.log('✓ Admin user created (email: admin@crm.com, password: admin123)');

    // Create manager user for Brand 1
    const managerUser = await User.create({
      name: 'Manager User',
      email: 'manager@crm.com',
      password: 'manager123',
      role: 'manager',
      brandId: brand1.id,
      branchId: null // all branches in brand
    });
    console.log('✓ Manager user created (email: manager@crm.com, password: manager123)');

    // Create operator user for specific branch
    const operatorUser = await User.create({
      name: 'Operator User',
      email: 'operator@crm.com',
      password: 'operator123',
      role: 'operator',
      brandId: brand1.id,
      branchId: branches[0].id // Umhlanga branch
    });
    console.log('✓ Operator user created (email: operator@crm.com, password: operator123)');

    // Create 50 mock contacts
    const now = new Date();
    const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

    for (let i = 0; i < 50; i++) {
      const name = mockNames[i];
      const nameParts = name.split(' ');
      const firstName = nameParts[0];
      const lastName = nameParts[1];

      // Randomly decide if contact has email, mobile, or both
      const hasEmail = Math.random() > 0.1; // 90% have email
      const hasMobile = Math.random() > 0.1; // 90% have mobile

      const email = hasEmail ? `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com` : null;
      const mobile = hasMobile ? `082${String(i).padStart(7, '0')}` : null;

      // Ensure at least one contact method
      const finalEmail = email || (mobile ? null : `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`);
      const finalMobile = mobile || (email ? null : `082${String(i).padStart(7, '0')}`);

      // Randomly assign brand and branch
      const randomBranch = branches[Math.floor(Math.random() * branches.length)];
      const assignedBrandId = randomBranch.brandId;
      const assignedBranchId = randomBranch.id;
      const assignedProvince = randomBranch.province;

      // Random gender
      const gender = genders[Math.floor(Math.random() * genders.length)];

      // Random source
      const primarySource = sources[Math.floor(Math.random() * sources.length)];

      // Create dynamic fields based on source
      let dynamicFields = {};
      if (primarySource === 'voice') {
        dynamicFields = {
          call_outcome: callOutcomes[Math.floor(Math.random() * callOutcomes.length)],
          agent: agents[Math.floor(Math.random() * agents.length)],
          call_duration: Math.floor(Math.random() * 600) + 30, // 30-630 seconds
          caller_number: finalMobile
        };
      } else {
        dynamicFields = {
          whatsapp_message: 'Interested in booking a spa treatment',
          chat_initiated: true
        };
      }

      // Create contact
      const createdAt = randomDate(threeMonthsAgo, now);
      const contact = await Contact.create({
        brandId: assignedBrandId,
        primaryBranchId: assignedBranchId,
        firstName,
        lastName,
        name, // Keep full name for backward compatibility
        email: finalEmail,
        mobile: finalMobile,
        gender,
        province: assignedProvince,
        source: primarySource,
        dynamicFields,
        createdAt
      });

      // Create initial history entry
      await ContactHistory.create({
        contactId: contact.id,
        source: primarySource,
        data: {
          name,
          email: finalEmail,
          mobile: finalMobile,
          ...dynamicFields
        },
        touchpointDate: createdAt
      });

      // 40% chance of having additional touchpoints
      if (Math.random() > 0.6) {
        const numTouchpoints = Math.floor(Math.random() * 3) + 1;
        for (let j = 0; j < numTouchpoints; j++) {
          const touchpointSource = sources[Math.floor(Math.random() * sources.length)];
          const touchpointDate = randomDate(createdAt, now);
          
          let touchpointData = { name, email: finalEmail, mobile: finalMobile };
          if (touchpointSource === 'voice') {
            touchpointData = {
              ...touchpointData,
              call_outcome: callOutcomes[Math.floor(Math.random() * callOutcomes.length)],
              agent: agents[Math.floor(Math.random() * agents.length)]
            };
          }
          
          await ContactHistory.create({
            contactId: contact.id,
            source: touchpointSource,
            data: touchpointData,
            touchpointDate
          });
        }
      }
    }

    console.log('✓ 50 mock contacts created with history');
    console.log('\n=== Seeding Complete ===');
    console.log('\nYou can now login with:');
    console.log('  Admin    - email: admin@crm.com    | password: admin123');
    console.log('  Manager  - email: manager@crm.com  | password: manager123');
    console.log('  Operator - email: operator@crm.com | password: operator123');
    
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
