const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const morgan = require('morgan');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Middleware
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// In-memory storage for demo purposes
const conversations = new Map();
const contexts = new Map();

// Mock AI response generator
const generateAIResponse = (message, context, chatMode) => {
  const responses = {
    expert: [
      "Based on your skin concerns, I recommend starting with a gentle cleanser and incorporating a vitamin C serum in the morning. The key is consistency and patience - skincare results typically take 4-6 weeks to become visible.",
      "Your skin type suggests you might benefit from a double cleansing routine in the evening. This involves using an oil-based cleanser first, followed by a water-based cleanser to ensure all impurities are removed.",
      "For your specific concerns, I'd suggest looking into products with niacinamide, which helps regulate oil production and minimize pore appearance. Start with a 5% concentration to avoid irritation.",
      "Hydration is crucial for all skin types. Even oily skin needs moisture - look for lightweight, non-comedogenic moisturizers with hyaluronic acid or glycerin as key ingredients."
    ],
    casual: [
      "Hey! So based on what you're telling me, it sounds like your skin might really love some gentle TLC. Have you tried a basic routine with cleanser, moisturizer, and SPF?",
      "Ooh, I totally get that! Skincare can be overwhelming at first, but let's keep it simple. What's your current routine looking like?",
      "That's such a common concern! The good news is there are tons of great options out there. What's your budget looking like for skincare?",
      "I love that you're taking care of your skin! It's all about finding what works for YOU. Everyone's skin is different, so don't worry if it takes some trial and error."
    ]
  };

  const modeResponses = responses[chatMode] || responses.expert;
  const randomResponse = modeResponses[Math.floor(Math.random() * modeResponses.length)];
  
  return {
    response: randomResponse,
    confidence: 0.85 + Math.random() * 0.13,
    shouldEscalate: Math.random() < 0.1, // 10% chance of escalation
    recommendations: generateRecommendations(context),
    context: updateContextFromMessage(message, context)
  };
};

const generateRecommendations = (context) => {
  const recommendations = [
    { type: 'product', name: 'Gentle Foaming Cleanser', reason: 'Perfect for daily cleansing without stripping natural oils' },
    { type: 'ingredient', name: 'Hyaluronic Acid', reason: 'Excellent for hydration and plumping effect' },
    { type: 'routine', name: 'Morning SPF Application', reason: 'Essential for preventing premature aging and sun damage' }
  ];
  
  return recommendations.slice(0, Math.floor(Math.random() * 3) + 1);
};

const updateContextFromMessage = (message, currentContext) => {
  const newContext = { ...currentContext };
  const lowerMessage = message.toLowerCase();
  
  // Extract skin type
  if (lowerMessage.includes('oily')) newContext.skinType = 'oily';
  else if (lowerMessage.includes('dry')) newContext.skinType = 'dry';
  else if (lowerMessage.includes('combination')) newContext.skinType = 'combination';
  else if (lowerMessage.includes('sensitive')) newContext.skinType = 'sensitive';
  
  // Extract concerns
  const concerns = [];
  if (lowerMessage.includes('acne') || lowerMessage.includes('breakout')) concerns.push('acne');
  if (lowerMessage.includes('wrinkle') || lowerMessage.includes('aging')) concerns.push('anti-aging');
  if (lowerMessage.includes('dark spot') || lowerMessage.includes('pigmentation')) concerns.push('pigmentation');
  if (lowerMessage.includes('sensitive') || lowerMessage.includes('irritation')) concerns.push('sensitivity');
  
  if (concerns.length > 0) {
    newContext.concerns = [...new Set([...newContext.concerns, ...concerns])];
  }
  
  return newContext;
};

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId, context, chatMode = 'expert' } = req.body;
    
    if (!message || !sessionId) {
      return res.status(400).json({ error: 'Message and sessionId are required' });
    }

    // Get or create conversation
    if (!conversations.has(sessionId)) {
      conversations.set(sessionId, []);
    }
    
    const conversation = conversations.get(sessionId);
    
    // Add user message to conversation
    const userMessage = {
      id: uuidv4(),
      sender: 'user',
      text: message,
      timestamp: new Date().toISOString()
    };
    conversation.push(userMessage);
    
    // Generate AI response
    const aiResponse = generateAIResponse(message, context, chatMode);
    
    // Add bot message to conversation
    const botMessage = {
      id: uuidv4(),
      sender: 'bot',
      text: aiResponse.response,
      timestamp: new Date().toISOString(),
      confidence: aiResponse.confidence,
      shouldEscalate: aiResponse.shouldEscalate,
      recommendations: aiResponse.recommendations
    };
    conversation.push(botMessage);
    
    // Update context
    contexts.set(sessionId, aiResponse.context);
    
    res.json(aiResponse);
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get conversation history
app.get('/api/conversation/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const messages = conversations.get(sessionId) || [];
    const context = contexts.get(sessionId) || {};
    
    res.json({ messages, context });
  } catch (error) {
    console.error('Conversation history error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update customer context
app.put('/api/context/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const context = req.body;
    
    contexts.set(sessionId, context);
    res.json({ success: true, context });
  } catch (error) {
    console.error('Context update error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get product recommendations
app.post('/api/recommendations', (req, res) => {
  try {
    const { skinType, concerns, priceRange } = req.body;
    
    const recommendations = [
      {
        id: 1,
        name: 'Gentle Daily Cleanser',
        brand: 'SkinCare Pro',
        price: '$24.99',
        rating: 4.5,
        description: 'Perfect for daily use, removes impurities without stripping natural oils',
        suitableFor: [skinType],
        addresses: concerns.slice(0, 2)
      },
      {
        id: 2,
        name: 'Hydrating Serum',
        brand: 'GlowLab',
        price: '$32.99',
        rating: 4.7,
        description: 'Intensive hydration with hyaluronic acid and vitamin B5',
        suitableFor: ['all'],
        addresses: ['dryness', 'dehydration']
      },
      {
        id: 3,
        name: 'Daily SPF 30 Moisturizer',
        brand: 'SunGuard',
        price: '$28.99',
        rating: 4.6,
        description: 'Lightweight moisturizer with broad-spectrum sun protection',
        suitableFor: ['all'],
        addresses: ['sun protection', 'daily hydration']
      }
    ];
    
    res.json({ recommendations });
  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Report issue
app.post('/api/report', (req, res) => {
  try {
    const { sessionId, messageId, issue } = req.body;
    
    // In a real app, this would save to a database
    console.log('Issue reported:', { sessionId, messageId, issue, timestamp: new Date().toISOString() });
    
    res.json({ success: true, message: 'Issue reported successfully' });
  } catch (error) {
    console.error('Report error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Catch-all for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 GlowSkin AI Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;