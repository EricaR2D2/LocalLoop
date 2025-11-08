import Anthropic from '@anthropic-ai/sdk';
import db from './database.js';
import { generatePersonalizedEmail } from './aiEmailGenerator.js';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * Generate referral based on visit and time-based rules
 * @param {Object} visit - Visit object with customer_id, business_id, timestamp
 * @param {Array} allBusinesses - Array of all businesses in the network
 * @returns {Object} - {recommendedBusiness, reason, sendTime}
 */
export function generateReferralSimple(visit, allBusinesses) {
  const visitTime = new Date(visit.timestamp);
  const hour = visitTime.getUTCHours(); // Use UTC hours to match ISO timestamp

  // Time-based category mapping with reasons
  let targetCategory;
  let reason;
  let sendTime;

  if (hour >= 7 && hour < 11) {
    // 7-11 AM visit → recommend 'lunch' category
    targetCategory = 'lunch';
    reason = 'Perfect timing for lunch!';
    sendTime = new Date(visitTime.getTime() + 2 * 60 * 60 * 1000); // 2 hours later
  } else if (hour >= 11 && hour < 15) {
    // 11 AM-3 PM visit → recommend 'dinner' category
    targetCategory = 'dinner';
    reason = 'Great spot for dinner tonight!';
    sendTime = new Date(visitTime.getTime() + 4 * 60 * 60 * 1000); // 4 hours later
  } else if (hour >= 15 && hour < 19) {
    // 3-7 PM visit → recommend 'coffee' or 'services' category
    targetCategory = Math.random() < 0.5 ? 'coffee' : 'services';
    reason = targetCategory === 'coffee'
      ? 'Grab a coffee and unwind!'
      : 'Check out this local gem!';
    sendTime = new Date(visitTime.getTime() + 1 * 60 * 60 * 1000); // 1 hour later
  } else {
    // After 7 PM → recommend breakfast or coffee for next day
    targetCategory = 'coffee';
    reason = 'Start your morning right tomorrow!';
    // Send at 7 AM next day
    sendTime = new Date(visitTime);
    sendTime.setDate(sendTime.getDate() + 1);
    sendTime.setHours(7, 0, 0, 0);
  }

  // Filter businesses by target category and exclude current business
  const filteredBusinesses = allBusinesses.filter(
    b => b.category === targetCategory && b.id !== visit.business_id
  );

  // Pick random business from filtered list
  let recommendedBusiness;
  if (filteredBusinesses.length > 0) {
    const randomIndex = Math.floor(Math.random() * filteredBusinesses.length);
    recommendedBusiness = filteredBusinesses[randomIndex];
  } else {
    // Fallback: pick any business except the one just visited
    const fallbackBusinesses = allBusinesses.filter(b => b.id !== visit.business_id);
    if (fallbackBusinesses.length > 0) {
      const randomIndex = Math.floor(Math.random() * fallbackBusinesses.length);
      recommendedBusiness = fallbackBusinesses[randomIndex];
      reason = 'You might enjoy this local spot!';
    } else {
      return null; // No businesses available
    }
  }

  return {
    recommendedBusiness,
    reason,
    sendTime: sendTime.toISOString()
  };
}

// Legacy function for backward compatibility
function selectNextBusiness(currentBusinessId, visitTime) {
  const hour = new Date(visitTime).getUTCHours(); // Use UTC hours

  // Time-based category mapping
  let targetCategory;
  if (hour >= 7 && hour < 11) {
    targetCategory = 'lunch';
  } else if (hour >= 11 && hour < 15) {
    targetCategory = 'dinner';
  } else if (hour >= 15 && hour < 19) {
    targetCategory = Math.random() < 0.5 ? 'coffee' : 'services';
  } else {
    targetCategory = 'coffee';
  }

  // Get a business in the target category (excluding current business)
  const stmt = db.prepare(`
    SELECT * FROM businesses
    WHERE category = ? AND id != ?
    ORDER BY RANDOM()
    LIMIT 1
  `);

  const business = stmt.get(targetCategory, currentBusinessId);

  // If no business found in target category, get any other business
  if (!business) {
    const fallbackStmt = db.prepare(`
      SELECT * FROM businesses
      WHERE id != ?
      ORDER BY RANDOM()
      LIMIT 1
    `);
    return fallbackStmt.get(currentBusinessId);
  }

  return business;
}

// Generate personalized email using the new AI Email Generator
async function generateReferralEmail(customerEmail, fromBusiness, toBusiness, visitTime, reason) {
  const hour = new Date(visitTime).getUTCHours(); // Use UTC hours
  const timeOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';

  // Get customer name from email (extract first part before @)
  const customerName = customerEmail.split('@')[0].charAt(0).toUpperCase() + customerEmail.split('@')[0].slice(1);

  // Build referral data object for the new AI email generator
  const referralData = {
    customerName: customerName,
    referringBusiness: {
      name: fromBusiness.name,
      category: fromBusiness.category
    },
    referredBusiness: {
      name: toBusiness.name,
      category: toBusiness.category,
      description: toBusiness.description || null,
      specialOffer: toBusiness.special_offer || null
    },
    context: {
      timeOfDay: timeOfDay,
      reason: reason || 'your next local spot'
    }
  };

  // Use the new AI email generator
  return await generatePersonalizedEmail(referralData);
}

// Main referral generation function with AI email generation
export async function generateReferral(visitId, customerId, businessId, visitTime) {
  // Get current business details
  const currentBusiness = db.prepare('SELECT * FROM businesses WHERE id = ?').get(businessId);

  if (!currentBusiness) {
    throw new Error('Business not found');
  }

  // Get customer details
  const customer = db.prepare('SELECT * FROM customers WHERE id = ?').get(customerId);

  if (!customer) {
    throw new Error('Customer not found');
  }

  // Get all businesses for the new generateReferralSimple function
  const allBusinesses = db.prepare('SELECT * FROM businesses').all();

  // Create visit object for the new function
  const visit = {
    customer_id: customerId,
    business_id: businessId,
    timestamp: visitTime
  };

  // Use the new time-based referral logic
  const referralData = generateReferralSimple(visit, allBusinesses);

  if (!referralData || !referralData.recommendedBusiness) {
    throw new Error('No suitable business found for referral');
  }

  const nextBusiness = referralData.recommendedBusiness;

  // Generate personalized email with Claude using the new AI email generator
  const emailContent = await generateReferralEmail(
    customer.email,
    currentBusiness,
    nextBusiness,
    visitTime,
    referralData.reason // Pass the reason from the time-based logic
  );

  // Save referral to database
  const insertReferral = db.prepare(`
    INSERT INTO referrals (customer_id, referring_business_id, referred_business_id, email_subject, email_body)
    VALUES (?, ?, ?, ?, ?)
  `);

  const result = insertReferral.run(
    customerId,
    businessId,
    nextBusiness.id,
    emailContent.subject,
    emailContent.body
  );

  return {
    id: result.lastInsertRowid,
    customer_id: customerId,
    referring_business_id: businessId,
    referred_business_id: nextBusiness.id,
    from_business: {
      id: currentBusiness.id,
      name: currentBusiness.name,
      category: currentBusiness.category
    },
    to_business: {
      id: nextBusiness.id,
      name: nextBusiness.name,
      category: nextBusiness.category
    },
    email_subject: emailContent.subject,
    email_body: emailContent.body,
    created_at: new Date().toISOString(),
    // Include the new fields from generateReferralSimple
    reason: referralData.reason,
    send_time: referralData.sendTime
  };
}

