# 🔄 LocalLoop - AI-Powered Neighborhood Business Referral Network

**Hackathon MVP** - Drive foot traffic across local businesses with personalized AI-generated referrals.

## 🎯 Concept

When a customer visits a local business (e.g., coffee shop at 9 AM), they automatically receive a personalized AI-generated email recommending their next local business to visit (e.g., lunch spot nearby). This creates a network effect that drives foot traffic across neighborhood businesses.

## ✨ Features

- **Modern React Dashboard**: Built with React 18 + Vite + Tailwind CSS
- **AI Referral Engine**: Claude Sonnet 4 powered personalized email generation
- **Smart Routing**: Time-of-day based business recommendations
- **Real-time Stats**: Live dashboard with network metrics and analytics
- **Timeline View**: Auto-refreshing referral feed (updates every 10s)
- **Quick Demo Mode**: One-click customer visit simulation
- **Business Descriptions**: Rich business profiles with special offers
- **9 Demo Businesses**: Coffee shops, restaurants, grocery stores, and more

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Anthropic Claude API key ([get one here](https://console.anthropic.com/))

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/EricaR2D2/LocalLoop.git
cd LocalLoop
```

2. **Install backend dependencies:**
```bash
npm install
```

3. **Install frontend dependencies:**
```bash
cd client
npm install
cd ..
```

4. **Set up environment variables:**
```bash
# Create .env file in root directory
# Add your Claude API key:
ANTHROPIC_API_KEY=your_actual_api_key_here
```

5. **Initialize database with seed data:**
```bash
npm run init-db
```

### Running the Application

You need to run TWO servers (open two terminal windows):

**Terminal 1 - Backend API:**
```bash
npm run dev
```
This starts the Express API server on `http://localhost:3001`

**Terminal 2 - React Frontend:**
```bash
cd client
npm run dev
```
This starts the Vite dev server on `http://localhost:5173`

**Then open your browser to:** `http://localhost:5173`

## 📖 How to Demo

### Quick Demo (30 seconds):

1. **View Dashboard** - See stats showing 9 businesses in network
2. **Select a business** - Click on "Brooklyn Brew" or any business
3. **Click "Simulate Customer Visit"** - Purple button in Quick Demo section
4. **Watch the magic!** - AI generates personalized referral in 2 seconds
5. **View the email** - Modal shows full email with special offers
6. **Check the timeline** - New referral appears with "Just now" timestamp

### Full Demo (2 minutes):

1. **Stats Overview** - Top of page shows network metrics
2. **Select Brooklyn Brew** - Click the business card
3. **Add a customer** - Use Customer Form to add "sarah@example.com"
4. **Log a visit** - Click "Log Visit Now" in Visit Logger
5. **See AI email** - Modal shows personalized referral
6. **Watch auto-refresh** - Timeline updates every 10 seconds
7. **Try different times:**
   - Morning visit (7-11 AM) → Suggests lunch
   - Lunch visit (11 AM-3 PM) → Suggests dinner
   - Afternoon visit (3-7 PM) → Suggests coffee or services

### Pre-loaded Demo Data:

**9 Businesses:**
- Brooklyn Brew (coffee)
- Sweetwaters Coffee & Tea (coffee)
- Sal's Sandwich Shop (lunch)
- Maria's Bistro (dinner)
- Green Market (grocery)
- Green Grapes Provisions (grocery)
- The Book Nook (services)
- The Green Grape (services - wine shop)
- Annie's Ginger Elixir (services - health store)

**3 Customers:**
- Alice Johnson (alice@example.com)
- Bob Smith (bob@example.com)
- Carol Williams (carol@example.com)

## 🏗️ Architecture

### Tech Stack:
- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: SQLite (file-based, perfect for hackathons)
- **AI**: Anthropic Claude Sonnet 4 (claude-sonnet-4-20250514)

### Flow Diagram:
```
Customer Visit → Log Visit API → Referral Engine → Claude AI → Email Generated
                      ↓                                              ↓
                  Database                                      Dashboard
                  (SQLite)                                      (React UI)
```

### How It Works:
1. **Customer visits business** (e.g., Coffee Shop at 9 AM)
2. **System logs visit** to database
3. **Referral engine** selects next business based on time-of-day rules
4. **Claude AI** generates personalized email (subject + body)
5. **Email displayed** in dashboard (demo mode - no actual sending)
6. **Business owner** sees referral analytics

### Project Structure:
```
LocalLoop/
├── server/
│   ├── index.js              # Express API server
│   ├── database.js           # SQLite database setup
│   ├── init-db.js            # Database initialization & seed data
│   ├── referral-engine.js    # Referral logic
│   └── aiEmailGenerator.js   # Claude AI integration
├── client/
│   ├── src/
│   │   ├── App.jsx           # Main React app
│   │   ├── components/       # React components
│   │   │   ├── StatsOverview.jsx
│   │   │   ├── BusinessList.jsx
│   │   │   ├── CustomerForm.jsx
│   │   │   ├── VisitLogger.jsx
│   │   │   ├── QuickVisitButton.jsx
│   │   │   ├── ReferralFeed.jsx
│   │   │   └── ReferralModal.jsx
│   │   └── index.css         # Tailwind styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── package.json
├── .env                      # Environment variables (create this!)
└── README.md
```

### Database Schema:
- **businesses** - Local businesses in the network
- **customers** - Customer email list
- **visits** - Customer visit logs
- **referrals** - Generated AI referrals

## 🤖 AI Referral Logic

1. **Time-based routing:**
   - Morning (6-11 AM) → Lunch
   - Lunch (11 AM-3 PM) → Dinner
   - Afternoon (3-6 PM) → Dessert
   - Evening/Night → Coffee (next morning)

2. **Claude generates:**
   - Personalized email subject
   - Warm, conversational email body
   - Context-aware recommendations

## 📊 API Endpoints

- `GET /api/businesses` - List all businesses
- `POST /api/businesses` - Register new business
- `GET /api/customers` - List all customers
- `POST /api/customers` - Add new customer
- `POST /api/visits` - Log visit & generate referral (⭐ main endpoint)
- `GET /api/referrals` - List all referrals
- `GET /api/stats` - Get network statistics

## 🎨 Customization

### Add more business categories:
Edit `server/referral-engine.js` to add new time-based routing rules.

### Change AI model:
Edit `server/referral-engine.js` line 48 to use a different Claude model.

### Customize email tone:
Edit the prompt in `server/referral-engine.js` function `generateReferralEmail()`.

## 🐛 Troubleshooting

**"Error generating referral"**
- Make sure your `.env` file has a valid `ANTHROPIC_API_KEY`
- Check that the backend server is running on port 3001

**"Cannot connect to API"**
- Ensure both servers are running (backend on 3001, frontend on 3000)
- Check browser console for CORS errors

**Database errors:**
- Delete `localloop.db` and run `npm run init-db` again

## 🚀 Next Steps (Post-Hackathon)

- [ ] Actual email sending (SendGrid/Mailgun integration)
- [ ] SMS notifications
- [ ] Customer mobile app
- [ ] Business analytics dashboard
- [ ] Conversion tracking
- [ ] Revenue sharing model
- [ ] Geographic clustering
- [ ] A/B testing for email content

## 📝 License

MIT - Built for hackathon demo purposes

---

**Built with ❤️ for local businesses**

