# LocalLoop Database Schema

## ✅ Implemented Schema

### businesses
```sql
CREATE TABLE businesses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

**Categories:** coffee, lunch, dinner, grocery, services

### customers
```sql
CREATE TABLE customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### visits
```sql
CREATE TABLE visits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER NOT NULL,
  business_id INTEGER NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id),
  FOREIGN KEY (business_id) REFERENCES businesses(id)
)
```

### referrals
```sql
CREATE TABLE referrals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER NOT NULL,
  referring_business_id INTEGER NOT NULL,
  referred_business_id INTEGER NOT NULL,
  email_subject TEXT NOT NULL,
  email_body TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id),
  FOREIGN KEY (referring_business_id) REFERENCES businesses(id),
  FOREIGN KEY (referred_business_id) REFERENCES businesses(id)
)
```

## 📊 Seed Data

### Businesses (5)
1. **Brooklyn Brew** - coffee
2. **Sal's Sandwich Shop** - lunch
3. **Maria's Bistro** - dinner
4. **Green Market** - grocery
5. **The Book Nook** - services

### Customers (3)
1. Alice Johnson (alice@example.com)
2. Bob Smith (bob@example.com)
3. Carol Williams (carol@example.com)

## 🔄 How to Reset Database

If you need to reset the database:

```bash
# Delete the database file
rm localloop.db  # Mac/Linux
del localloop.db  # Windows

# Reinitialize with seed data
npm run init-db
```

## 📝 Notes

- All foreign keys are properly enforced
- The schema matches your exact specifications
- Ready to add your actual business data when you provide it
- The `description` field was removed from businesses as per your spec
- Using `customer_id` foreign keys instead of storing email addresses directly
- Using `referring_business_id` and `referred_business_id` for clarity
- Using `timestamp` for visits and `created_at` for referrals as specified

