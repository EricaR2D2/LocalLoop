import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db, { initDatabase } from './database.js';
import { generateReferral, generateReferralSimple } from './referral-engine.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database on startup
initDatabase();

// ============ API ENDPOINTS ============

// Get all businesses - List all businesses in network
app.get('/api/businesses', (req, res) => {
  try {
    const businesses = db.prepare('SELECT * FROM businesses ORDER BY created_at DESC').all();
    res.json(businesses);
  } catch (error) {
    console.error('Error fetching businesses:', error);
    res.status(500).json({ error: 'Failed to fetch businesses' });
  }
});

// Register a new business
app.post('/api/businesses', (req, res) => {
  try {
    const { name, category, email } = req.body;

    // Validation
    if (!name || !category || !email) {
      return res.status(400).json({ error: 'Missing required fields: name, category, email' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Validate category
    const validCategories = ['coffee', 'lunch', 'dinner', 'grocery', 'services'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ error: `Invalid category. Must be one of: ${validCategories.join(', ')}` });
    }

    const stmt = db.prepare(`
      INSERT INTO businesses (name, category, email)
      VALUES (?, ?, ?)
    `);

    const result = stmt.run(name, category, email);

    const newBusiness = db.prepare('SELECT * FROM businesses WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(newBusiness);
  } catch (error) {
    if (error.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ error: 'Business with this email already exists' });
    }
    res.status(500).json({ error: error.message });
  }
});

// Get all customers
app.get('/api/customers', (req, res) => {
  try {
    const customers = db.prepare('SELECT * FROM customers ORDER BY created_at DESC').all();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a new customer
app.post('/api/customers', (req, res) => {
  try {
    const { email, name, business_id } = req.body;

    // Validation
    if (!email) {
      return res.status(400).json({ error: 'Missing required field: email' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Validate business_id if provided
    if (business_id) {
      const business = db.prepare('SELECT id FROM businesses WHERE id = ?').get(business_id);
      if (!business) {
        return res.status(404).json({ error: 'Business not found' });
      }
    }

    const stmt = db.prepare(`
      INSERT INTO customers (email, name)
      VALUES (?, ?)
    `);

    const result = stmt.run(email, name || null);

    const newCustomer = db.prepare('SELECT * FROM customers WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(newCustomer);
  } catch (error) {
    if (error.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ error: 'Customer with this email already exists' });
    }
    res.status(500).json({ error: error.message });
  }
});

// Log a customer visit and generate referral (KEY ENDPOINT)
app.post('/api/visits', async (req, res) => {
  try {
    const { customer_email, business_id, timestamp } = req.body;

    // Validation
    if (!customer_email || !business_id) {
      return res.status(400).json({ error: 'Missing required fields: customer_email, business_id' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customer_email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Get customer by email
    const customer = db.prepare('SELECT * FROM customers WHERE email = ?').get(customer_email);
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found. Please register customer first.' });
    }

    // Validate business exists
    const business = db.prepare('SELECT * FROM businesses WHERE id = ?').get(business_id);
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    // Insert visit record
    const visitTimestamp = timestamp || new Date().toISOString();
    const insertVisit = db.prepare(`
      INSERT INTO visits (customer_id, business_id, timestamp)
      VALUES (?, ?, ?)
    `);

    const visitResult = insertVisit.run(
      customer.id,
      business_id,
      visitTimestamp
    );

    const visitId = visitResult.lastInsertRowid;

    // Generate AI-powered referral
    const referral = await generateReferral(
      visitId,
      customer.id,
      business_id,
      visitTimestamp
    );

    res.status(201).json({
      visit: {
        id: visitId,
        customer_id: customer.id,
        customer_email: customer.email,
        business_id: business_id,
        business_name: business.name,
        timestamp: visitTimestamp
      },
      generated_referral: referral
    });
  } catch (error) {
    console.error('Error processing visit:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get recent referrals - Returns array with business names populated
app.get('/api/referrals', (req, res) => {
  try {
    const referrals = db.prepare(`
      SELECT
        r.id,
        r.customer_id,
        r.referring_business_id,
        r.referred_business_id,
        r.email_subject,
        r.email_body,
        r.created_at,
        c.email as customer_email,
        c.name as customer_name,
        b1.name as from_business_name,
        b1.category as from_business_category,
        b2.name as to_business_name,
        b2.category as to_business_category
      FROM referrals r
      JOIN customers c ON r.customer_id = c.id
      JOIN businesses b1 ON r.referring_business_id = b1.id
      JOIN businesses b2 ON r.referred_business_id = b2.id
      ORDER BY r.created_at DESC
      LIMIT 50
    `).all();

    res.json(referrals);
  } catch (error) {
    console.error('Error fetching referrals:', error);
    res.status(500).json({ error: 'Failed to fetch referrals' });
  }
});

// Get single referral by ID - Returns detailed referral information
app.get('/api/referrals/:id', (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({ error: 'Invalid referral ID' });
    }

    const referral = db.prepare(`
      SELECT
        r.id,
        r.customer_id,
        r.referring_business_id,
        r.referred_business_id,
        r.email_subject,
        r.email_body,
        r.created_at,
        c.email as customer_email,
        c.name as customer_name,
        b1.id as from_business_id,
        b1.name as from_business_name,
        b1.category as from_business_category,
        b1.email as from_business_email,
        b1.description as from_business_description,
        b1.special_offer as from_business_special_offer,
        b2.id as to_business_id,
        b2.name as to_business_name,
        b2.category as to_business_category,
        b2.email as to_business_email,
        b2.description as to_business_description,
        b2.special_offer as to_business_special_offer
      FROM referrals r
      JOIN customers c ON r.customer_id = c.id
      JOIN businesses b1 ON r.referring_business_id = b1.id
      JOIN businesses b2 ON r.referred_business_id = b2.id
      WHERE r.id = ?
    `).get(id);

    if (!referral) {
      return res.status(404).json({ error: 'Referral not found' });
    }

    // Format the response with nested objects
    const formattedReferral = {
      id: referral.id,
      customer: {
        id: referral.customer_id,
        email: referral.customer_email,
        name: referral.customer_name
      },
      from_business: {
        id: referral.from_business_id,
        name: referral.from_business_name,
        category: referral.from_business_category,
        email: referral.from_business_email,
        description: referral.from_business_description,
        special_offer: referral.from_business_special_offer
      },
      to_business: {
        id: referral.to_business_id,
        name: referral.to_business_name,
        category: referral.to_business_category,
        email: referral.to_business_email,
        description: referral.to_business_description,
        special_offer: referral.to_business_special_offer
      },
      email: {
        subject: referral.email_subject,
        body: referral.email_body
      },
      created_at: referral.created_at
    };

    res.json(formattedReferral);
  } catch (error) {
    console.error('Error fetching referral:', error);
    res.status(500).json({ error: 'Failed to fetch referral' });
  }
});

// Get analytics/stats
app.get('/api/stats', (req, res) => {
  try {
    const stats = {
      totalBusinesses: db.prepare('SELECT COUNT(*) as count FROM businesses').get().count,
      totalCustomers: db.prepare('SELECT COUNT(*) as count FROM customers').get().count,
      totalVisits: db.prepare('SELECT COUNT(*) as count FROM visits').get().count,
      totalReferrals: db.prepare('SELECT COUNT(*) as count FROM referrals').get().count,
      recentReferrals: db.prepare(`
        SELECT
          r.*,
          c.email as customer_email,
          c.name as customer_name,
          b1.name as from_business_name,
          b2.name as to_business_name
        FROM referrals r
        JOIN customers c ON r.customer_id = c.id
        JOIN businesses b1 ON r.referring_business_id = b1.id
        JOIN businesses b2 ON r.referred_business_id = b2.id
        ORDER BY r.created_at DESC
        LIMIT 5
      `).all()
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 LocalLoop API server running on http://localhost:${PORT}`);
  console.log(`📊 Database: localloop.db`);
  console.log(`🤖 AI: Claude API ${process.env.ANTHROPIC_API_KEY ? '✅' : '❌ (API key missing)'}`);
});

