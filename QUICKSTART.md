# ⚡ LocalLoop - Quick Start (2 Minutes)

## 🎯 What You Need

1. **Claude API Key** - Get from https://console.anthropic.com/
2. **Two Terminal Windows** - To run backend + frontend

## 🚀 Steps

### 1. Add Your API Key
Edit the `.env` file and replace `your_claude_api_key_here` with your actual Claude API key:
```
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
PORT=3001
```

### 2. Start Backend (Terminal 1)
**Windows:**
```bash
start-backend.bat
```

**Mac/Linux:**
```bash
npm run dev
```

You should see:
```
🚀 LocalLoop API server running on http://localhost:3001
🤖 AI: Claude API ✅
```

### 3. Start Frontend (Terminal 2)
**Windows:**
```bash
start-frontend.bat
```

**Mac/Linux:**
```bash
npm run frontend
```

You should see:
```
🌐 LocalLoop Frontend running on http://localhost:3000
```

### 4. Open Browser
Go to: **http://localhost:3000**

### 5. Try the Demo!

1. Click **"Demo"** tab
2. Select:
   - Customer: **Alice Johnson**
   - Business: **Morning Brew Coffee**
3. Click **"Log Visit & Generate Referral"**
4. Wait 3-5 seconds
5. See the AI-generated personalized email! ✨

## 🎤 Demo Tips

**Best Demo Scenarios:**

1. **Morning Coffee → Lunch**
   - Business: Morning Brew Coffee
   - Time: Leave empty (current time) or set to 9:00 AM
   - Result: AI suggests lunch spot

2. **Lunch → Dinner**
   - Business: Green Leaf Bistro
   - Time: Set to 1:00 PM
   - Result: AI suggests dinner restaurant

3. **Afternoon → Dessert**
   - Business: Pasta Paradise
   - Time: Set to 3:00 PM
   - Result: AI suggests dessert/bakery

## 🐛 Troubleshooting

**"Error generating referral"**
→ Check your `.env` file has the correct Claude API key

**Frontend won't load**
→ Make sure both servers are running (check both terminals)

**Database errors**
→ Run: `npm run init-db`

## 📊 What's Included

- ✅ 5 demo businesses (coffee, breakfast, lunch, dinner, dessert)
- ✅ 3 demo customers
- ✅ AI-powered referral engine
- ✅ Beautiful dashboard UI
- ✅ Real-time email generation

## 🎯 Key Features to Show

1. **AI Email Generation** - The "wow" factor
2. **Time-based Routing** - Smart business selection
3. **Dashboard Analytics** - Network growth tracking
4. **Easy Business Registration** - Simple onboarding

---

**Need help?** Check `SETUP.md` for detailed instructions.

**Ready to present?** Check `SETUP.md` for the demo script.

