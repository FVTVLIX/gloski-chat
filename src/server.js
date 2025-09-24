// server.js - Production Backend
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const OpenAI = require('openai');

const app = express();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Security & Rate Limiting
app.use(helmet());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50 // limit each IP to 50 requests per windowMs
});
app.use('/api/', limiter);

// Product Database Integration
const productDB = {
  async getRecommendations(skinType, concerns) {
    // Connect to your product database
    // Return relevant products based on skin type and concerns
  },
  
  async getIngredientInteractions(ingredient1, ingredient2) {
    // Check ingredient compatibility
    // Return interaction warnings or compatibility info
  }
};

// Conversation Context Storage (Redis/MongoDB)
const conversationStore = new Map(); // Use Redis in production

app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId, context } = req.body;
    
    // Retrieve conversation history
    const conversationHistory = conversationStore.get(sessionId) || [];
    
    // Generate AI response with context
    const aiResponse = await generateContextualResponse(message, context, conversationHistory);
    
    // Update conversation history
    conversationHistory.push(
      { role: 'user', content: message },
      { role: 'assistant', content: aiResponse.content }
    );
    conversationStore.set(sessionId, conversationHistory);
    
    // Update customer context
    const updatedContext = await updateCustomerContext(context, message, aiResponse.content);
    
    res.json({
      response: aiResponse.content,
      context: updatedContext,
      confidence: aiResponse.confidence,
      shouldEscalate: aiResponse.shouldEscalate
    });
    
  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

async function generateContextualResponse(message, context, history) {
  const systemPrompt = `${SKINCARE_SPECIALIST_PROMPT}

Current Customer Context:
- Skin Type: ${context.skinType || 'Unknown'}
- Main Concerns: ${context.concerns?.join(', ') || 'Not specified'}
- Current Products: ${context.currentRoutine?.join(', ') || 'None mentioned'}
- Sensitivities: ${context.sensitivities?.join(', ') || 'None known'}
- Experience Level: ${context.experienceLevel || 'Unknown'}

Conversation History Available: ${history.length > 0 ? 'Yes' : 'No'}
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      { role: "system", content: systemPrompt },
      ...history.slice(-10), // Keep last 10 messages for context
      { role: "user", content: message }
    ],
    temperature: 0.7,
    max_tokens: 1000
  });

  // Analyze response for escalation triggers
  const shouldEscalate = checkEscalationTriggers(completion.choices[0].message.content, message);
  
  return {
    content: completion.choices[0].message.content,
    confidence: calculateConfidence(completion.choices[0]),
    shouldEscalate
  };
}

function checkEscalationTriggers(response, userMessage) {
  const escalationKeywords = [
    'severe reaction', 'allergic reaction', 'burning', 'blistering',
    'prescription medication', 'dermatologist', 'medical condition',
    'rash that won\'t heal', 'suspicious mole'
  ];
  
  return escalationKeywords.some(keyword => 
    userMessage.toLowerCase().includes(keyword) || 
    response.toLowerCase().includes(keyword)
  );
}

app.listen(3001, () => {
  console.log('Skincare AI API running on port 3001');
});