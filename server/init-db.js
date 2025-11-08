import db, { initDatabase } from './database.js';

// Seed data for demo
const seedData = () => {
  // Drop existing tables to recreate with new schema
  db.exec('DROP TABLE IF EXISTS referrals');
  db.exec('DROP TABLE IF EXISTS visits');
  db.exec('DROP TABLE IF EXISTS customers');
  db.exec('DROP TABLE IF EXISTS businesses');

  // Reinitialize database with new schema
  initDatabase();

  // Insert demo businesses
  const insertBusiness = db.prepare(`
    INSERT INTO businesses (name, category, email, description, special_offer)
    VALUES (?, ?, ?, ?, ?)
  `);

  const businesses = [
    {
      name: 'Brooklyn Brew',
      category: 'coffee',
      email: 'owner@brooklynbrew.local',
      description: 'Artisanal coffee, cozy atmosphere, locally roasted beans',
      special_offer: 'Mention the referral for 10% off'
    },
    {
      name: "Sal's Sandwich Shop",
      category: 'lunch',
      email: 'owner@salssandwich.local',
      description: 'Family-owned Italian deli, 40 years, authentic sandwiches',
      special_offer: 'Free cookie with purchase'
    },
    {
      name: "Maria's Bistro",
      category: 'dinner',
      email: 'owner@mariasbistro.local',
      description: 'Farm-to-table bistro, seasonal menu, romantic ambiance',
      special_offer: 'Complimentary appetizer'
    },
    {
      name: 'Green Market',
      category: 'grocery',
      email: 'owner@greenmarket.local',
      description: 'Organic produce, local vendors, fresh daily',
      special_offer: '$5 off $25 purchase'
    },
    {
      name: 'The Book Nook',
      category: 'services',
      email: 'owner@booknook.local',
      description: 'Independent bookstore, rare finds, author events',
      special_offer: 'Free bookmark'
    },
    {
      name: 'The Green Grape',
      category: 'services',
      email: 'owner@greengrape.local',
      description: 'Curated wine shop, expert selections, tasting events',
      special_offer: '15% off your first bottle'
    },
    {
      name: 'Green Grapes Provisions',
      category: 'grocery',
      email: 'owner@greengrapesprovisions.local',
      description: 'Full-service supermarket, fresh produce, local products',
      special_offer: '$10 off $50 purchase'
    },
    {
      name: 'Sweetwaters Coffee & Tea',
      category: 'coffee',
      email: 'owner@sweetwaters.local',
      description: 'Cozy cafe, premium coffee and tea, homemade pastries',
      special_offer: 'Free pastry with any drink'
    },
    {
      name: "Annie's Ginger Elixir",
      category: 'services',
      email: 'owner@anniesginger.local',
      description: 'Natural health store, wellness products, holistic remedies',
      special_offer: '20% off first purchase'
    }
  ];

  businesses.forEach(b => {
    insertBusiness.run(b.name, b.category, b.email, b.description, b.special_offer);
  });

  // Insert demo customers
  const insertCustomer = db.prepare(`
    INSERT INTO customers (email, name)
    VALUES (?, ?)
  `);

  const customers = [
    { email: 'alice@example.com', name: 'Alice Johnson' },
    { email: 'bob@example.com', name: 'Bob Smith' },
    { email: 'carol@example.com', name: 'Carol Williams' }
  ];

  customers.forEach(c => {
    insertCustomer.run(c.email, c.name);
  });

  console.log('✅ Seed data inserted successfully');
  console.log(`   - ${businesses.length} businesses`);
  console.log(`   - ${customers.length} customers`);
};

seedData();

