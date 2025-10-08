# 🚀 Quick Start: Enable OpenAI API

## TL;DR - 5 Minute Setup

### Step 1: Get API Key (2 minutes)
1. Go to: https://platform.openai.com/signup
2. Sign up (needs phone verification)
3. Go to: https://platform.openai.com/api-keys
4. Click "Create new secret key"
5. Copy the key (starts with `sk-...`)

### Step 2: Install OpenAI Package (30 seconds)
```bash
cd backend
npm install openai@^4.20.0
```

### Step 3: Add API Key (30 seconds)
Create or edit `backend/.env` and add:
```env
OPENAI_API_KEY=sk-your-actual-key-here
OPENAI_MODEL=gpt-3.5-turbo
USE_OPENAI=true
```

Replace `sk-your-actual-key-here` with your real key!

### Step 4: Update server.js (2 minutes)

See the complete guide in `OPENAI-INTEGRATION-GUIDE.md`, or follow these quick changes:

**Add at top of server.js (after line 7):**
```javascript
const OpenAI = require('openai');
```

**Add after line 12:**
```javascript
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
```

**Replace the `generateAIResponse` function** with the one in the integration guide.

### Step 5: Test It!
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
npm start
```

Open http://localhost:3000 and ask:
```
I have oily skin with acne. What should I use?
```

You'll get a real AI response! 🎉

---

## Cost Estimate

**For Testing (gpt-3.5-turbo):**
- ~$0.002-0.005 per chat message
- $5 free credits = 1,000-2,500 messages

**For Production (gpt-4):**
- ~$0.05-0.15 per chat message
- Better quality responses
- More accurate skincare advice

**Recommendation:** Start with gpt-3.5-turbo for testing!

---

## Full Documentation

For complete details, see: `OPENAI-INTEGRATION-GUIDE.md`

---

## Need Help?

### Common Issues:

**"Incorrect API key"**
- Check for typos in your `.env` file
- Make sure key starts with `sk-`
- No quotes around the key

**"npm install openai failed"**
- Make sure you're in the `backend` folder
- Try: `npm cache clean --force` then retry

**"Still getting mock responses"**
- Check backend console for "✅ OpenAI configured"
- Make sure `USE_OPENAI=true` in `.env`
- Restart the backend server

---

That's it! You're now using real AI! 🤖✨

