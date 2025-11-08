# LocalLoop Referral Engine Documentation

## 📍 Overview

The LocalLoop Referral Engine is a **time-based intelligent recommendation system** that automatically generates personalized business referrals when customers visit local businesses.

## 🎯 Core Function: `generateReferralSimple(visit, allBusinesses)`

### Purpose
Takes a visit object and list of all businesses, then uses time-based rules to intelligently recommend the next business to visit.

### Parameters
- **visit** (Object): Visit object containing:
  - `customer_id` - Customer ID
  - `business_id` - Business being visited
  - `timestamp` - ISO 8601 timestamp of visit
  
- **allBusinesses** (Array): Array of all businesses in the network

### Returns
Object containing:
- **recommendedBusiness** - The selected business object
- **reason** - Human-readable reason for the recommendation
- **sendTime** - ISO timestamp for when to send the referral email

---

## ⏰ Time-Based Routing Rules

The engine uses intelligent time-based logic to recommend the most relevant next business:

### 1. **7-11 AM Visit** → Recommend **'lunch'** category
- **Logic**: Morning visit suggests lunch spot for later
- **Reason**: "Perfect timing for lunch!"
- **Send Time**: 2 hours after visit
- **Example**: Visit coffee shop at 9 AM → Recommend lunch spot, send at 11 AM

### 2. **11 AM-3 PM Visit** → Recommend **'dinner'** category  
- **Logic**: Lunch visit suggests dinner spot for evening
- **Reason**: "Great spot for dinner tonight!"
- **Send Time**: 4 hours after visit
- **Example**: Visit lunch spot at 1 PM → Recommend dinner spot, send at 5 PM

### 3. **3-7 PM Visit** → Recommend **'coffee'** or **'services'** category
- **Logic**: Afternoon visit suggests coffee or local service
- **Reason**: "Grab a coffee and unwind!" or "Check out this local gem!"
- **Send Time**: 1 hour after visit
- **Random Selection**: 50/50 chance between coffee and services
- **Example**: Visit grocery at 4 PM → Recommend coffee shop or bookstore, send at 5 PM

### 4. **After 7 PM Visit** → Recommend **'coffee'** category for next day
- **Logic**: Evening visit suggests coffee for next morning
- **Reason**: "Start your morning right tomorrow!"
- **Send Time**: 7:00 AM next day
- **Example**: Visit dinner spot at 8 PM → Recommend coffee shop, send at 7 AM tomorrow

---

## 🔄 Selection Algorithm

### Step 1: Determine Target Category
Based on visit time (UTC), select target category using rules above.

### Step 2: Filter Businesses
```javascript
filteredBusinesses = allBusinesses.filter(
  b => b.category === targetCategory && b.id !== visit.business_id
)
```
- Include only businesses in target category
- **Exclude the business just visited** (prevents immediate repeat)

### Step 3: Random Selection
```javascript
randomIndex = Math.floor(Math.random() * filteredBusinesses.length)
recommendedBusiness = filteredBusinesses[randomIndex]
```
- Pick random business from filtered list
- Ensures variety in recommendations

### Step 4: Fallback Logic
If no businesses found in target category:
```javascript
fallbackBusinesses = allBusinesses.filter(b => b.id !== visit.business_id)
recommendedBusiness = random(fallbackBusinesses)
reason = 'You might enjoy this local spot!'
```
- Pick any business except the one just visited
- Update reason to generic message

---

## 🤖 AI Email Generation

After selecting the recommended business, the engine generates a personalized email using **Claude 3.5 Sonnet**:

### Email Generation Process

1. **Context Building**
   - Customer email
   - Business just visited (name, category)
   - Recommended business (name, category)
   - Time of day (morning/afternoon/evening)

2. **AI Prompt**
   ```
   Write a warm, conversational email (150 words max) that:
   1. Thanks them for visiting [current business]
   2. Suggests [next business] as their next local spot
   3. Mentions why it's a great follow-up based on time of day
   4. Includes a friendly call-to-action to visit
   
   Tone: Friendly, local, community-focused. No corporate jargon.
   ```

3. **Response Format**
   ```json
   {
     "subject": "Thanks for visiting Brooklyn Brew! Try Sal's next",
     "body": "Hi Alice!\n\nThanks for stopping by Brooklyn Brew..."
   }
   ```

4. **Fallback Email**
   If AI generation fails, uses template:
   ```
   Subject: Thanks for visiting [Business A]! Try [Business B] next
   Body: Hi there!
   
   Thanks for supporting [Business A] today. We think you'd love 
   [Business B] as your next local stop.
   
   Stop by soon and keep supporting local!
   
   Your LocalLoop Network
   ```

---

## 📊 Database Integration

### Referral Record Saved
```sql
INSERT INTO referrals (
  customer_id, 
  referring_business_id, 
  referred_business_id, 
  email_subject, 
  email_body
) VALUES (?, ?, ?, ?, ?)
```

### Return Object
```javascript
{
  id: 1,
  customer_id: 1,
  referring_business_id: 1,
  referred_business_id: 2,
  from_business: {
    id: 1,
    name: "Brooklyn Brew",
    category: "coffee"
  },
  to_business: {
    id: 2,
    name: "Sal's Sandwich Shop",
    category: "lunch"
  },
  email_subject: "Thanks for visiting Brooklyn Brew!",
  email_body: "Hi Alice!...",
  created_at: "2025-11-08T14:30:01.000Z",
  reason: "Perfect timing for lunch!",
  send_time: "2025-11-08T16:30:01.000Z"
}
```

---

## 🔌 Integration with POST /api/visits

The referral engine is automatically triggered when a visit is logged:

```javascript
// 1. Log visit to database
const visitResult = insertVisit.run(customer_id, business_id, timestamp);

// 2. Generate AI-powered referral
const referral = await generateReferral(
  visitId,
  customerId,
  businessId,
  visitTimestamp
);

// 3. Return both visit and referral
res.status(201).json({
  visit: { ... },
  generated_referral: referral
});
```

---

## 📝 Example Scenarios

### Scenario 1: Morning Coffee Visit
```
Visit: Brooklyn Brew at 9:00 AM
↓
Target Category: lunch
↓
Recommended: Sal's Sandwich Shop
↓
Reason: "Perfect timing for lunch!"
Send Time: 11:00 AM (2 hours later)
```

### Scenario 2: Lunch Visit
```
Visit: Sal's Sandwich Shop at 1:00 PM
↓
Target Category: dinner
↓
Recommended: Maria's Bistro
↓
Reason: "Great spot for dinner tonight!"
Send Time: 5:00 PM (4 hours later)
```

### Scenario 3: Evening Visit
```
Visit: Maria's Bistro at 8:00 PM
↓
Target Category: coffee (for next day)
↓
Recommended: Brooklyn Brew
↓
Reason: "Start your morning right tomorrow!"
Send Time: 7:00 AM next day
```

---

## 🎯 Key Features

✅ **Time-aware recommendations** - Suggests businesses based on time of day  
✅ **Prevents immediate repeats** - Excludes business just visited  
✅ **Random variety** - Picks random business from filtered list  
✅ **Intelligent fallback** - Handles edge cases gracefully  
✅ **AI-powered emails** - Personalized, conversational messaging  
✅ **Scheduled send times** - Optimal timing for each recommendation  
✅ **Category-based routing** - Logical flow through business types  

---

## 🔧 Configuration

### Business Categories
The engine supports these categories:
- `coffee` - Coffee shops, cafes
- `lunch` - Lunch spots, sandwich shops
- `dinner` - Dinner restaurants, bistros
- `grocery` - Markets, grocery stores
- `services` - Bookstores, services, other local businesses

### Time Zones
- All timestamps use **UTC** (ISO 8601 format)
- Hour extraction uses `getUTCHours()` for consistency
- Send times calculated in UTC

---

## 🚀 Usage

### Direct Function Call
```javascript
import { generateReferralSimple } from './referral-engine.js';

const visit = {
  customer_id: 1,
  business_id: 1,
  timestamp: '2025-11-08T09:00:00.000Z'
};

const allBusinesses = db.prepare('SELECT * FROM businesses').all();

const result = generateReferralSimple(visit, allBusinesses);
// Returns: { recommendedBusiness, reason, sendTime }
```

### Via API Endpoint
```bash
POST /api/visits
{
  "customer_email": "alice@example.com",
  "business_id": 1,
  "timestamp": "2025-11-08T09:00:00.000Z"
}
```

---

## 📈 Future Enhancements

Potential improvements:
- Customer preference learning
- Visit history analysis
- Distance-based recommendations
- Business popularity weighting
- A/B testing different time windows
- Multi-language support
- Custom business hours integration

---

**The referral engine is the core "wow factor" of LocalLoop - intelligent, automated, AI-powered local business discovery!** 🎉

