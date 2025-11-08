# LocalLoop API Documentation

Base URL: `http://localhost:3001/api`

## 📋 API Endpoints

### 1. POST /api/businesses
**Register a new business**

**Request:**
```json
{
  "name": "Brooklyn Brew",
  "category": "coffee",
  "email": "owner@brooklynbrew.com"
}
```

**Valid Categories:**
- `coffee`
- `lunch`
- `dinner`
- `grocery`
- `services`

**Response (201 Created):**
```json
{
  "id": 1,
  "name": "Brooklyn Brew",
  "category": "coffee",
  "email": "owner@brooklynbrew.com",
  "created_at": "2025-11-08T12:00:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request` - Missing required fields or invalid data
- `409 Conflict` - Business with this email already exists
- `500 Internal Server Error` - Server error

---

### 2. GET /api/businesses
**List all businesses in network**

**Request:**
```
GET /api/businesses
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Brooklyn Brew",
    "category": "coffee",
    "email": "owner@brooklynbrew.com",
    "created_at": "2025-11-08T12:00:00.000Z"
  },
  {
    "id": 2,
    "name": "Sal's Sandwich Shop",
    "category": "lunch",
    "email": "owner@salssandwich.com",
    "created_at": "2025-11-08T12:01:00.000Z"
  }
]
```

**Error Responses:**
- `500 Internal Server Error` - Server error

---

### 3. POST /api/customers
**Add customer to business**

**Request:**
```json
{
  "email": "alice@example.com",
  "name": "Alice Johnson",
  "business_id": 1
}
```

**Fields:**
- `email` (required) - Customer email address
- `name` (optional) - Customer name
- `business_id` (optional) - Associated business ID (validated if provided)

**Response (201 Created):**
```json
{
  "id": 1,
  "email": "alice@example.com",
  "name": "Alice Johnson",
  "created_at": "2025-11-08T12:00:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request` - Missing email or invalid format
- `404 Not Found` - Business not found (if business_id provided)
- `409 Conflict` - Customer with this email already exists
- `500 Internal Server Error` - Server error

---

### 4. POST /api/visits ⭐ **KEY ENDPOINT**
**Log customer visit and trigger AI referral generation**

**Request:**
```json
{
  "customer_email": "alice@example.com",
  "business_id": 1,
  "timestamp": "2025-11-08T14:30:00.000Z"
}
```

**Fields:**
- `customer_email` (required) - Email of the customer visiting
- `business_id` (required) - ID of the business being visited
- `timestamp` (optional) - Visit timestamp (defaults to current time)

**Logic:**
1. Validates customer exists
2. Validates business exists
3. Creates visit record in database
4. Triggers AI-powered referral generation using Claude API
5. Returns both visit details and generated referral

**Response (201 Created):**
```json
{
  "visit": {
    "id": 1,
    "customer_id": 1,
    "customer_email": "alice@example.com",
    "business_id": 1,
    "business_name": "Brooklyn Brew",
    "timestamp": "2025-11-08T14:30:00.000Z"
  },
  "generated_referral": {
    "id": 1,
    "customer_id": 1,
    "referring_business_id": 1,
    "referred_business_id": 2,
    "from_business": {
      "id": 1,
      "name": "Brooklyn Brew",
      "category": "coffee"
    },
    "to_business": {
      "id": 2,
      "name": "Sal's Sandwich Shop",
      "category": "lunch"
    },
    "email_subject": "Thanks for visiting Brooklyn Brew! Try Sal's Sandwich Shop next",
    "email_body": "Hi Alice!\n\nThanks for stopping by Brooklyn Brew this morning...",
    "created_at": "2025-11-08T14:30:01.000Z"
  }
}
```

**Error Responses:**
- `400 Bad Request` - Missing required fields or invalid email format
- `404 Not Found` - Customer or business not found
- `500 Internal Server Error` - Server error or AI generation failure

---

### 5. GET /api/referrals
**Get recent referrals with business names populated**

**Request:**
```
GET /api/referrals
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "customer_id": 1,
    "referring_business_id": 1,
    "referred_business_id": 2,
    "email_subject": "Thanks for visiting Brooklyn Brew!",
    "email_body": "Hi Alice!\n\nThanks for stopping by...",
    "created_at": "2025-11-08T14:30:01.000Z",
    "customer_email": "alice@example.com",
    "customer_name": "Alice Johnson",
    "from_business_name": "Brooklyn Brew",
    "from_business_category": "coffee",
    "to_business_name": "Sal's Sandwich Shop",
    "to_business_category": "lunch"
  }
]
```

**Notes:**
- Returns up to 50 most recent referrals
- Ordered by `created_at` descending (newest first)
- Includes full customer and business details via JOIN queries

**Error Responses:**
- `500 Internal Server Error` - Server error

---

## 🔒 Validation Rules

### Email Validation
All email fields are validated using regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

### Category Validation
Business categories must be one of: `coffee`, `lunch`, `dinner`, `grocery`, `services`

### Foreign Key Validation
- `business_id` must reference an existing business
- `customer_email` must reference an existing customer

---

## 🚨 Error Handling

All endpoints include proper error handling:

1. **Input Validation** - Checks for required fields and valid formats
2. **Database Validation** - Verifies foreign key references exist
3. **Unique Constraints** - Prevents duplicate emails
4. **Detailed Error Messages** - Returns helpful error descriptions
5. **Proper HTTP Status Codes** - Uses appropriate status codes for each error type

---

## 📊 Additional Endpoints

### GET /api/customers
Returns all customers in the system

### GET /api/stats
Returns analytics including:
- Total businesses, customers, visits, referrals
- Recent referrals with full details

### GET /health
Health check endpoint

---

## 🧪 Testing Examples

### cURL Examples

**Register a business:**
```bash
curl -X POST http://localhost:3001/api/businesses \
  -H "Content-Type: application/json" \
  -d '{"name":"Brooklyn Brew","category":"coffee","email":"owner@brooklynbrew.com"}'
```

**Add a customer:**
```bash
curl -X POST http://localhost:3001/api/customers \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","name":"Alice Johnson"}'
```

**Log a visit (trigger AI referral):**
```bash
curl -X POST http://localhost:3001/api/visits \
  -H "Content-Type: application/json" \
  -d '{"customer_email":"alice@example.com","business_id":1}'
```

**Get all referrals:**
```bash
curl http://localhost:3001/api/referrals
```

---

## 🎯 Key Features

✅ **Comprehensive validation** on all inputs  
✅ **Proper error handling** with descriptive messages  
✅ **Foreign key validation** to ensure data integrity  
✅ **AI-powered referral generation** using Claude API  
✅ **Time-based routing logic** for intelligent recommendations  
✅ **Populated responses** with business names via SQL JOINs  
✅ **RESTful design** following best practices  

