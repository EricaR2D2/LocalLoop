# ✅ LocalLoop Testing Checklist

## Pre-Demo Testing (10 minutes)

### 1. Environment Setup
- [ ] `.env` file exists with valid Claude API key
- [ ] Database initialized (`npm run init-db` completed successfully)
- [ ] Node modules installed (`npm install` completed)

### 2. Backend Server Test
- [ ] Run `npm run dev` in Terminal 1
- [ ] See message: "🚀 LocalLoop API server running on http://localhost:3001"
- [ ] See message: "🤖 AI: Claude API ✅" (not ❌)
- [ ] Test health endpoint: Open http://localhost:3001/health in browser
  - Should see: `{"status":"ok","timestamp":"..."}`

### 3. Frontend Server Test
- [ ] Run `npm run frontend` in Terminal 2
- [ ] See message: "🌐 LocalLoop Frontend running on http://localhost:3000"
- [ ] Open http://localhost:3000 in browser
- [ ] Page loads without errors (check browser console)

### 4. Dashboard Tab Test
- [ ] Dashboard shows 4 stat cards
- [ ] Total Businesses: 5
- [ ] Total Customers: 3
- [ ] Total Visits: 0
- [ ] Total Referrals: 0
- [ ] "Recent Referrals" section shows "No referrals yet" message

### 5. Businesses Tab Test
- [ ] Shows 5 businesses in grid:
  - Morning Brew Coffee (coffee)
  - Sunny Side Cafe (breakfast)
  - Green Leaf Bistro (lunch)
  - Pasta Paradise (dinner)
  - Sweet Treats Bakery (dessert)
- [ ] Add business form is visible
- [ ] Try adding a test business (optional)

### 6. Customers Tab Test
- [ ] Shows 3 customers:
  - Alice Johnson (alice@example.com)
  - Bob Smith (bob@example.com)
  - Carol Williams (carol@example.com)
- [ ] Add customer form is visible

### 7. Demo Tab - Main Feature Test
- [ ] Form has three fields:
  - Customer Email (dropdown)
  - Business Visited (dropdown)
  - Visit Time (datetime input)

**Test Case 1: Morning Coffee Visit**
- [ ] Select Customer: Alice Johnson
- [ ] Select Business: Morning Brew Coffee
- [ ] Leave Visit Time empty
- [ ] Click "Log Visit & Generate Referral"
- [ ] Button shows "🤖 Generating AI Referral..." (loading state)
- [ ] Wait 3-10 seconds
- [ ] Green success box appears
- [ ] Shows "Referral Generated!" header
- [ ] Displays From/To business names
- [ ] Shows customer email
- [ ] Shows AI-generated subject line
- [ ] Shows AI-generated email body (personalized, mentions both businesses)

**Test Case 2: Lunch Visit → Dinner Referral**
- [ ] Select Customer: Bob Smith
- [ ] Select Business: Green Leaf Bistro
- [ ] Set Visit Time: Today at 1:00 PM
- [ ] Click "Log Visit & Generate Referral"
- [ ] Referral generated successfully
- [ ] Recommended business should be dinner category (Pasta Paradise)

**Test Case 3: Afternoon Visit → Dessert Referral**
- [ ] Select Customer: Carol Williams
- [ ] Select Business: Pasta Paradise
- [ ] Set Visit Time: Today at 3:00 PM
- [ ] Click "Log Visit & Generate Referral"
- [ ] Referral generated successfully
- [ ] Recommended business should be dessert category (Sweet Treats Bakery)

### 8. Dashboard Update Test
- [ ] Go back to Dashboard tab
- [ ] Total Visits should now be 3 (or however many you tested)
- [ ] Total Referrals should match visits
- [ ] Recent Referrals section shows the generated referrals
- [ ] Each referral card shows:
  - From business → To business
  - Customer email
  - Email subject
  - Timestamp

### 9. Email Quality Test
Review the generated emails for:
- [ ] Personalized greeting
- [ ] Mentions the business they just visited
- [ ] Recommends the next business
- [ ] Explains why it's a good follow-up
- [ ] Friendly, conversational tone
- [ ] No corporate jargon
- [ ] Call-to-action to visit
- [ ] Reasonable length (not too long)

### 10. Error Handling Test
**Test with invalid API key:**
- [ ] Edit `.env` and set `ANTHROPIC_API_KEY=invalid_key`
- [ ] Restart backend server
- [ ] Try to generate referral
- [ ] Should see error message (not crash)
- [ ] Restore valid API key and restart

### 11. Browser Compatibility Test
- [ ] Test in Chrome/Edge
- [ ] Test in Firefox (if available)
- [ ] Test in Safari (if on Mac)
- [ ] Mobile responsive view (resize browser window)

### 12. Performance Test
- [ ] Generate 5 referrals in a row
- [ ] Each should complete in 3-10 seconds
- [ ] No memory leaks (check Task Manager)
- [ ] UI remains responsive

## Common Issues & Solutions

### Issue: "Error generating referral"
**Solutions:**
1. Check `.env` file has valid Claude API key
2. Check backend terminal for error messages
3. Verify API key has credits/is active
4. Check internet connection

### Issue: Frontend shows blank page
**Solutions:**
1. Check browser console for errors
2. Verify both servers are running
3. Try hard refresh (Ctrl+Shift+R)
4. Try incognito/private mode

### Issue: CORS errors
**Solutions:**
1. Verify backend is running on port 3001
2. Verify frontend is running on port 3000
3. Check `cors` is enabled in server/index.js

### Issue: Database errors
**Solutions:**
1. Delete `localloop.db` file
2. Run `npm run init-db` again
3. Restart backend server

### Issue: Slow AI generation (>15 seconds)
**Possible causes:**
1. Slow internet connection
2. Claude API rate limiting
3. High API load
**Solution:** Wait or try again

## Demo Day Checklist

### 30 Minutes Before
- [ ] Close all unnecessary applications
- [ ] Clear browser cache
- [ ] Restart both servers
- [ ] Generate 1 test referral to warm up
- [ ] Have backup screenshots ready

### 10 Minutes Before
- [ ] Browser open to http://localhost:3000
- [ ] Both servers running and verified
- [ ] Dashboard tab showing correct stats
- [ ] Demo tab ready with form visible
- [ ] Know which customer/business combo you'll demo

### During Demo
- [ ] Speak while AI is generating (don't wait in silence)
- [ ] Have backup talking points if generation is slow
- [ ] Show the email quality, not just that it works
- [ ] Emphasize the personalization

### After Demo
- [ ] Be ready to answer questions about:
  - Business model
  - Scalability
  - Privacy/data handling
  - Next steps/roadmap

## Success Criteria

✅ **Minimum Viable Demo:**
- Backend and frontend running
- Can generate at least 1 referral
- Email looks personalized and professional

✅ **Good Demo:**
- Generate 2-3 referrals with different scenarios
- Show time-based routing working
- Dashboard updates correctly

✅ **Great Demo:**
- Smooth, confident presentation
- Multiple referrals showing variety
- Answer questions about architecture
- Discuss business model and next steps

Good luck! 🚀

