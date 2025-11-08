# 🚀 LocalLoop Setup Guide - 3-Hour Hackathon

## ⏱️ Time Breakdown

- **Setup & Dependencies**: 10 minutes
- **Testing**: 10 minutes
- **Demo Preparation**: 10 minutes
- **Presentation Prep**: 10 minutes
- **Buffer**: 20 minutes

## 📋 Pre-Demo Checklist

### 1. Install Dependencies (5 min)
```bash
npm install
```

### 2. Get Claude API Key (5 min)
1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Go to API Keys section
4. Create a new API key
5. Copy the key

### 3. Configure Environment
Create a `.env` file in the root directory:
```bash
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
PORT=3001
```

### 4. Initialize Database (1 min)
```bash
npm run init-db
```

You should see:
```
✅ Database initialized successfully
✅ Seed data inserted successfully
   - 5 businesses
   - 3 customers
```

### 5. Start Servers (2 min)

**Terminal 1 - Backend:**
```bash
npm run dev
```

Expected output:
```
🚀 LocalLoop API server running on http://localhost:3001
📊 Database: localloop.db
🤖 AI: Claude API ✅
```

**Terminal 2 - Frontend:**
```bash
npm run frontend
```

Expected output:
```
🌐 LocalLoop Frontend running on http://localhost:3000
📱 Open your browser to see the dashboard
```

### 6. Test the Application (5 min)

1. **Open browser:** http://localhost:3000
2. **Check Dashboard tab** - Should show:
   - 5 businesses
   - 3 customers
   - 0 visits
   - 0 referrals

3. **Go to Demo tab**
4. **Generate first referral:**
   - Customer: Alice Johnson
   - Business: Morning Brew Coffee
   - Leave time empty
   - Click "Log Visit & Generate Referral"
   - Wait 3-5 seconds for AI generation
   - Should see green success box with personalized email

5. **Try different times:**
   - Set visit time to 1:00 PM → Should suggest dinner
   - Set visit time to 3:00 PM → Should suggest dessert

## 🎤 Demo Script (5 minutes)

### Opening (30 seconds)
"LocalLoop solves a critical problem for local businesses: customer retention and cross-promotion. Instead of each business marketing alone, we create a network effect where every customer visit generates a referral to another local business."

### Live Demo (3 minutes)

**Step 1: Show the Problem**
"Imagine you own a coffee shop. A customer visits at 9 AM. How do you keep them in the neighborhood for lunch?"

**Step 2: Show the Solution**
- Navigate to Demo tab
- "When Alice visits Morning Brew Coffee at 9 AM..."
- Click "Log Visit & Generate Referral"
- "Our AI instantly generates a personalized email recommending a lunch spot"

**Step 3: Show the AI Magic**
- Point out the personalized subject line
- Read part of the email body
- "This is 100% AI-generated using Claude, personalized based on:
  - Time of day
  - Business type
  - Customer context"

**Step 4: Show the Network Effect**
- Go to Dashboard tab
- "Now we have 1 referral. Imagine this at scale:"
- Show the stats cards
- "Every visit generates a referral, creating a virtuous cycle"

### Closing (1 minute)
"This is an MVP built in 3 hours. Next steps:
- Actual email sending
- Mobile app for customers
- Analytics for business owners
- Revenue sharing model

The key insight: AI makes personalized marketing scalable for small businesses."

## 🎯 Key Talking Points

1. **Problem**: Local businesses struggle with customer retention and cross-promotion
2. **Solution**: Automated, AI-powered referral network
3. **Technology**: Claude AI generates personalized emails in real-time
4. **Business Model**: Subscription for businesses + revenue sharing on conversions
5. **Scalability**: Works for any neighborhood, any business type

## 🐛 Quick Fixes

### If AI generation fails:
- Check `.env` file has correct API key
- Check backend terminal for errors
- Fallback: Show pre-generated referral from Dashboard

### If frontend won't load:
- Check both servers are running
- Try http://localhost:3000 in incognito mode
- Check browser console for errors

### If database errors:
```bash
rm localloop.db
npm run init-db
```

## 📊 Demo Data Reference

**Businesses:**
1. Morning Brew Coffee (coffee) - 9 AM visits
2. Sunny Side Cafe (breakfast) - 8 AM visits
3. Green Leaf Bistro (lunch) - 12 PM visits
4. Pasta Paradise (dinner) - 6 PM visits
5. Sweet Treats Bakery (dessert) - 3 PM visits

**Customers:**
- Alice Johnson (alice@example.com)
- Bob Smith (bob@example.com)
- Carol Williams (carol@example.com)

**Time-based Routing:**
- Morning (6-11 AM) → Lunch
- Lunch (11 AM-3 PM) → Dinner
- Afternoon (3-6 PM) → Dessert
- Evening → Coffee (next day)

## ✅ Final Checklist Before Demo

- [ ] Both servers running
- [ ] Browser open to http://localhost:3000
- [ ] Dashboard shows correct stats
- [ ] Test referral generation works
- [ ] Have backup talking points ready
- [ ] Know your next steps/roadmap
- [ ] Practice demo flow 2-3 times

Good luck! 🚀

