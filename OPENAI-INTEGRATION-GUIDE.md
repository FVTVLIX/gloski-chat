# 🤖 OpenAI API Integration Guide

## Overview

This guide will show you how to replace the mock responses in your Glowski AI Chat with actual OpenAI API calls.

---

## 📋 Prerequisites

1. **OpenAI API Account**
   - Go to: https://platform.openai.com/signup
   - Create an account (requires phone verification)
   - Add payment method (you'll get $5 free credits to start)

2. **Get Your API Key**
   - Visit: https://platform.openai.com/api-keys
   - Click "Create new secret key"
   - Copy the key (starts with `sk-...`)
   - **Important:** Save it somewhere safe! You can only see it once.

---

## 🔧 Step 1: Install OpenAI Package

Open a terminal in the backend directory:

```bash
cd backend
npm install openai@^4.20.0
```

This will add the official OpenAI Node.js library.

---

## 🔐 Step 2: Add Your API Key

### Option A: Using .env file (Recommended)

1. Open or create `backend/.env`:

```bash
# backend/.env
PORT=3001
NODE_ENV=development

# Add your OpenAI API key here
OPENAI_API_KEY=sk-your-actual-api-key-here

# Optional: Choose your model
OPENAI_MODEL=gpt-4
# or use gpt-3.5-turbo for faster/cheaper responses
```

2. Replace `sk-your-actual-api-key-here` with your actual API key

### Option B: Set Environment Variable (Temporary)

**Windows:**
```bash
set OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Mac/Linux:**
```bash
export OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Note:** This only lasts for the current terminal session.

---

## 📝 Step 3: Update server.js

### 3.1: Add OpenAI Import

At the top of `backend/server.js`, add after line 7:

```javascript
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// ADD THIS LINE:
const OpenAI = require('openai');
```

### 3.2: Initialize OpenAI Client

After line 12 (after `const PORT`), add:

```javascript
const PORT = process.env.PORT || 3001;

// ADD THESE LINES:
// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Configuration
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4';
const USE_OPENAI = process.env.USE_OPENAI === 'true' || !!process.env.OPENAI_API_KEY;
```

### 3.3: Replace the generateAIResponse Function

Find the `generateAIResponse` function (around line 299) and replace it with this:

```javascript
const generateAIResponse = async (message, context, chatMode) => {
  const startTime = Date.now();
  
  // If OpenAI is not configured, use mock responses
  if (!USE_OPENAI) {
    return generateMockResponse(message, context, chatMode);
  }

  try {
    // Get product recommendations based on detected skin type
    let recommendations = [];
    const input = message.toLowerCase();
    
    if (input.includes('oily') || input.includes('acne')) {
      recommendations = getProductRecommendations('oily', ['acne'], context.preferredPriceRange);
    } else if (input.includes('dry') || input.includes('hydration')) {
      recommendations = getProductRecommendations('dry', ['dryness'], context.preferredPriceRange);
    } else if (input.includes('sensitive')) {
      recommendations = getProductRecommendations('sensitive', ['sensitivity'], context.preferredPriceRange);
    }

    // Build conversation history
    const conversationHistory = conversationStore.get(context.sessionId) || [];
    const recentHistory = conversationHistory.slice(-6); // Last 3 exchanges

    // Create context-aware system prompt
    const systemPrompt = `${SKINCARE_SPECIALIST_PROMPT}

CUSTOMER PROFILE:
- Skin Type: ${context.skinType || 'Not specified'}
- Concerns: ${context.concerns?.length > 0 ? context.concerns.join(', ') : 'Not specified'}
- Experience Level: ${context.experienceLevel || 'Unknown'}
- Budget: ${context.preferredPriceRange || 'Any'}

RESPONSE MODE: ${chatMode}
- Quick: Brief, actionable advice (2-3 paragraphs)
- Expert: Balanced detail with scientific backing (4-5 paragraphs)
- Detailed: Comprehensive analysis with step-by-step protocols (6+ paragraphs)

AVAILABLE PRODUCTS TO RECOMMEND:
${recommendations.length > 0 ? recommendations.map(p => `- ${p.name} ($${p.price}): ${p.description}`).join('\n') : 'No specific products loaded yet'}

Format your response with clear sections, emojis, and markdown for better readability.`;

    // Make the API call to OpenAI
    const completion = await openai.chat.completions.create({
      model: OPENAI_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        ...recentHistory.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'assistant',
          content: msg.content
        })),
        { role: 'user', content: message }
      ],
      temperature: 0.7,
      max_tokens: chatMode === 'quick' ? 300 : chatMode === 'detailed' ? 1000 : 600,
      presence_penalty: 0.1,
      frequency_penalty: 0.1,
    });

    const response = completion.choices[0].message.content;
    const processingTime = Date.now() - startTime;
    const shouldEscalate = checkEscalationTriggers(message, response);

    // Calculate confidence based on finish_reason and response quality
    let confidence = 0.85;
    if (completion.choices[0].finish_reason === 'stop') confidence = 0.92;
    if (response.includes('dermatologist') || shouldEscalate) confidence = 0.75;
    if (response.length < 100) confidence = 0.70;

    console.log(`✅ OpenAI Response generated in ${processingTime}ms`);
    console.log(`Model: ${OPENAI_MODEL}, Tokens: ${completion.usage?.total_tokens || 'N/A'}`);

    return {
      response,
      confidence,
      recommendations,
      shouldEscalate,
      processingTime,
      model: OPENAI_MODEL,
      tokensUsed: completion.usage?.total_tokens
    };

  } catch (error) {
    console.error('OpenAI API Error:', error.message);
    
    // Fallback to mock response if OpenAI fails
    console.log('⚠️ Falling back to mock response');
    return generateMockResponse(message, context, chatMode);
  }
};
```

### 3.4: Add Mock Response Fallback

Add this function right after the new `generateAIResponse`:

```javascript
// Fallback mock response generator (original logic)
const generateMockResponse = (message, context, chatMode) => {
  const startTime = Date.now();
  let response = '';
  let confidence = 0.85;
  let recommendations = [];
  
  const input = message.toLowerCase();
  
  // [COPY THE ENTIRE ORIGINAL generateAIResponse BODY HERE]
  // All the if/else conditions for oily, retinol, dry, sensitive, etc.
  
  // ... (keep all the original mock response logic)
  
  const processingTime = Date.now() - startTime;
  const shouldEscalate = checkEscalationTriggers(message, response);
  
  return {
    response,
    confidence,
    recommendations,
    shouldEscalate,
    processingTime,
    model: 'mock'
  };
};
```

---

## 🧪 Step 4: Test the Integration

### 4.1: Start the Backend

```bash
cd backend
npm run dev
```

You should see:
```
🚀 Glowski AI Server running on port 3001
✅ OpenAI API configured (Model: gpt-4)
```

Or if no API key:
```
⚠️ OpenAI not configured - using mock responses
```

### 4.2: Test with Frontend

1. Start the frontend:
   ```bash
   npm start
   ```

2. Open http://localhost:3000

3. Try asking:
   ```
   I have oily skin with occasional breakouts. What products should I use?
   ```

4. Check the backend console for:
   ```
   ✅ OpenAI Response generated in 2341ms
   Model: gpt-4, Tokens: 523
   ```

---

## 💰 Cost Considerations

### Pricing (as of 2024)

| Model | Input | Output | Typical Cost/Chat |
|-------|-------|--------|-------------------|
| **gpt-3.5-turbo** | $0.50/1M tokens | $1.50/1M tokens | $0.002-0.005 |
| **gpt-4** | $30/1M tokens | $60/1M tokens | $0.05-0.15 |
| **gpt-4-turbo** | $10/1M tokens | $30/1M tokens | $0.02-0.06 |

### Recommendations:

1. **Start with gpt-3.5-turbo** for testing:
   ```env
   OPENAI_MODEL=gpt-3.5-turbo
   ```

2. **Use gpt-4 for production** (better quality):
   ```env
   OPENAI_MODEL=gpt-4
   ```

3. **Monitor usage** at: https://platform.openai.com/usage

---

## ⚙️ Advanced Configuration

### Rate Limiting for OpenAI

Add to `backend/.env`:

```env
# Max OpenAI requests per minute
OPENAI_RATE_LIMIT=20

# Max tokens per response
OPENAI_MAX_TOKENS=600

# Temperature (0.0 - 2.0, lower = more focused)
OPENAI_TEMPERATURE=0.7
```

Update the API call:

```javascript
const completion = await openai.chat.completions.create({
  model: OPENAI_MODEL,
  messages: [...],
  temperature: parseFloat(process.env.OPENAI_TEMPERATURE) || 0.7,
  max_tokens: parseInt(process.env.OPENAI_MAX_TOKENS) || 600,
  // Add streaming for real-time responses:
  stream: false, // Set to true for streaming
});
```

---

## 🔍 Debugging

### Check if API Key is Loaded

Add this to your startup (in `app.listen` callback):

```javascript
app.listen(PORT, () => {
  console.log(`🚀 Glowski AI Server running on port ${PORT}`);
  console.log(`🤖 OpenAI: ${USE_OPENAI ? `✅ Configured (Model: ${OPENAI_MODEL})` : '⚠️ Not configured - using mock responses'}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});
```

### Test API Key Directly

Create `backend/test-openai.js`:

```javascript
require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function test() {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'user', content: 'Say hello!' }
      ],
      max_tokens: 20,
    });
    console.log('✅ OpenAI API working!');
    console.log('Response:', completion.choices[0].message.content);
  } catch (error) {
    console.error('❌ OpenAI API Error:', error.message);
  }
}

test();
```

Run: `node backend/test-openai.js`

---

## ⚠️ Security Best Practices

### 1. Never Commit Your API Key

Add to `.gitignore`:
```
.env
.env.local
.env.*.local
```

### 2. Use Environment Variables in Production

On Heroku:
```bash
heroku config:set OPENAI_API_KEY=sk-...
```

On Vercel/Netlify:
- Add environment variables in dashboard
- Set `OPENAI_API_KEY` and `OPENAI_MODEL`

### 3. Add Usage Limits

```javascript
// Track usage per session
const usageTracking = new Map();

app.post('/api/chat', async (req, res) => {
  const { sessionId } = req.body;
  
  // Check usage
  const usage = usageTracking.get(sessionId) || 0;
  if (usage > 20) {
    return res.status(429).json({ 
      error: 'Rate limit exceeded for this session' 
    });
  }
  
  usageTracking.set(sessionId, usage + 1);
  // ... rest of your code
});
```

---

## 🎯 Quick Summary

### To Enable OpenAI:

1. Install: `npm install openai@^4.20.0`
2. Get API key from https://platform.openai.com/api-keys
3. Add to `backend/.env`: `OPENAI_API_KEY=sk-...`
4. Update `server.js` with the code above
5. Restart backend: `npm run dev`

### To Use Mock Responses (Free):

Simply don't set `OPENAI_API_KEY` or set:
```env
USE_OPENAI=false
```

---

## 📚 Additional Resources

- **OpenAI Docs**: https://platform.openai.com/docs
- **Node.js SDK**: https://github.com/openai/openai-node
- **Pricing**: https://openai.com/pricing
- **Best Practices**: https://platform.openai.com/docs/guides/production-best-practices

---

## 🆘 Troubleshooting

### Error: "Incorrect API key provided"
- Check your API key in `backend/.env`
- Make sure it starts with `sk-`
- No extra spaces or quotes

### Error: "Rate limit exceeded"
- You've hit OpenAI's rate limit
- Wait a minute and try again
- Consider upgrading your plan

### Error: "Insufficient quota"
- You've used all your credits
- Add payment method at: https://platform.openai.com/account/billing

### Responses are too short/long
- Adjust `max_tokens` in the API call
- Quick mode: 300 tokens
- Expert mode: 600 tokens  
- Detailed mode: 1000 tokens

---

**Ready to use real AI! 🚀**

