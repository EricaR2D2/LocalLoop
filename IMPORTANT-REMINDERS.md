# ⚠️ IMPORTANT REMINDERS - Read Before Demo!

## 🔑 CRITICAL: API Key Setup

**YOU MUST DO THIS BEFORE ANYTHING WORKS:**

1. Get your Claude API key from: https://console.anthropic.com/
2. Open the `.env` file in this directory
3. Replace `your_claude_api_key_here` with your actual API key
4. Save the file

**The `.env` file should look like:**
```
ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here-with-lots-of-characters
PORT=3001
```

**Without this, the AI referral generation will NOT work!**

## 🚀 How to Start (Every Time)

You need **TWO terminal windows**:

### Terminal 1 - Backend
```bash
npm run dev
```
Wait for: "🚀 LocalLoop API server running on http://localhost:3001"

### Terminal 2 - Frontend
```bash
npm run frontend
```
Wait for: "🌐 LocalLoop Frontend running on http://localhost:3000"

### Then Open Browser
Go to: **http://localhost:3000**

## ⚡ Quick Test Before Demo

1. Open http://localhost:3000
2. Go to "Demo" tab
3. Select any customer and business
4. Click "Log Visit & Generate Referral"
5. Wait 3-5 seconds
6. You should see a green box with AI-generated email

**If this works, you're ready to demo!**

## 🎯 Best Demo Scenario

**Scenario 1: Morning Coffee → Lunch**
- Customer: Alice Johnson
- Business: Morning Brew Coffee
- Time: Leave empty (or set to 9:00 AM)
- Result: AI suggests lunch spot

**Why this works well:**
- Clear time-based logic (morning → lunch)
- Relatable scenario (everyone gets morning coffee)
- Shows AI personalization

## 🐛 If Something Goes Wrong

### "Error generating referral"
→ Check your `.env` file has the correct Claude API key
→ Make sure backend server is running (Terminal 1)

### Frontend won't load
→ Make sure BOTH servers are running
→ Try refreshing the page (F5)

### Slow AI generation (>10 seconds)
→ This is normal sometimes, just wait
→ Talk through what's happening while waiting
→ Have backup screenshots ready

## 📱 What to Show in Demo

1. **Dashboard** - Show the network stats
2. **Demo Tab** - Log a visit and generate referral
3. **Generated Email** - Read the subject and part of the body
4. **Emphasize** - "This is 100% AI-generated, personalized in real-time"

## 🎤 Key Talking Points

1. **Problem**: "Local businesses can't afford marketing like big chains"
2. **Solution**: "AI-powered referral network costs less than one Facebook ad"
3. **Technology**: "Uses Claude AI to generate personalized emails"
4. **Network Effect**: "More businesses = more value for everyone"
5. **Next Steps**: "Ready for pilot with 5 businesses"

## ⏰ Timing

- **Setup**: 2 minutes (start servers, open browser)
- **Introduction**: 30 seconds
- **Live Demo**: 3 minutes
- **Q&A**: 1.5 minutes
- **Total**: ~7 minutes

## 💡 Pro Tips

1. **Test before presenting** - Generate at least one referral to make sure it works
2. **Have backup** - Take screenshots of a successful referral
3. **Talk while waiting** - Don't stand in silence while AI generates
4. **Show the email quality** - Read parts of it, highlight personalization
5. **Be confident** - You built something impressive!

## 📊 Numbers to Know

- **Market**: 33 million small businesses in US
- **Pricing**: $50/month per business
- **Example Network**: 20 businesses = $1,000 MRR
- **Local Marketing Spend**: $100B annually in US

## 🎓 If Asked Technical Questions

**"What AI model do you use?"**
→ "Claude 3.5 Sonnet by Anthropic, the latest and most capable model"

**"How do you select which business to recommend?"**
→ "Time-based routing logic: morning visits suggest lunch, lunch suggests dinner, etc."

**"What's your tech stack?"**
→ "React frontend, Node.js backend, SQLite database, Claude API for AI"

**"How would you scale this?"**
→ "Multi-tenant architecture, cloud deployment, email service integration"

**"What about privacy?"**
→ "Customers opt-in, can opt-out anytime, we only store email and visit history"

## ✅ Pre-Demo Checklist

- [ ] Claude API key added to `.env` file
- [ ] Both servers running (backend + frontend)
- [ ] Browser open to http://localhost:3000
- [ ] Tested one referral generation successfully
- [ ] Know which customer/business you'll demo
- [ ] Have backup screenshots ready
- [ ] Practiced demo flow at least once
- [ ] Know your talking points
- [ ] Ready to answer questions

## 🎯 What Success Looks Like

**Minimum Success:**
- Servers running
- Generate 1 referral successfully
- Explain the concept clearly

**Good Success:**
- Generate 2-3 referrals
- Show different time-based scenarios
- Answer technical questions

**Great Success:**
- Smooth, confident presentation
- Impressive AI-generated emails
- Clear business model explanation
- Audience excited about the concept

## 🚨 Emergency Backup Plan

If the live demo fails:

1. **Have screenshots** of successful referrals ready
2. **Explain what should happen**: "Normally, the AI would generate a personalized email here..."
3. **Show the code**: Open `server/referral-engine.js` and explain the logic
4. **Focus on the concept**: The idea is solid even if tech has hiccups

## 🎉 After the Demo

- Be ready for questions
- Have your contact info ready
- Mention you're looking for pilot businesses
- Ask for feedback
- Network with other participants

## 📝 Final Reminder

**The most important thing is the IDEA and the AI-generated emails.**

Even if there are small technical issues, if you can show:
1. The problem you're solving
2. How AI makes it scalable
3. The quality of the generated emails
4. The business model

**You'll have a successful demo!**

---

**You've got this! 🚀**

**Good luck with your hackathon! 🎤**

