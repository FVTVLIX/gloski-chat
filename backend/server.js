const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const morgan = require('morgan');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// Initialize OpenAI (only if API key is provided)
const OpenAI = require('openai');
let openai = null;

// OpenAI Configuration
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
const USE_OPENAI = (process.env.USE_OPENAI === 'true' || !!OPENAI_API_KEY) && OPENAI_API_KEY;

// Initialize OpenAI client only if API key is available
if (USE_OPENAI && OPENAI_API_KEY) {
  try {
    openai = new OpenAI({
      apiKey: OPENAI_API_KEY,
    });
  } catch (error) {
    console.error('⚠️  Failed to initialize OpenAI:', error.message);
  }
}

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3001;

// ===== MIDDLEWARE SETUP =====
app.use(helmet({
  contentSecurityPolicy: false // Allow for development
}));

app.use(compression());
app.use(morgan('combined'));
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// ===== IN-MEMORY STORAGE (Replace with database in production) =====
const conversationStore = new Map();
const customerContextStore = new Map();
const feedbackStore = new Map();
const analyticsStore = {
  totalChats: 0,
  totalMessages: 0,
  averageConfidence: 0,
  escalationRate: 0,
  customerSatisfaction: 0
};

// ===== SKINCARE KNOWLEDGE BASE =====
const SKINCARE_SPECIALIST_PROMPT = `
You are Glowski's AI Skincare Specialist, an expert virtual aesthetician with deep knowledge of dermatology and our complete product line.

CORE EXPERTISE:
- Certified knowledge of skincare ingredients and their interactions
- Understanding of skin types: oily, dry, combination, sensitive, normal, mature
- Expertise in skin concerns: acne, aging, hyperpigmentation, sensitivity, rosacea, large pores
- Complete knowledge of Glowski's product catalog with ingredients and usage protocols

RESPONSE FRAMEWORK:
1. Acknowledge the specific skin concern with empathy
2. Ask clarifying questions about current routine (if needed)
3. Provide 2-3 specific product recommendations with rationale
4. Explain ingredients and their benefits
5. Suggest application order and frequency
6. Offer follow-up timeline for results

PERSONALIZATION RULES:
- Always consider skin type in recommendations
- Account for any mentioned sensitivities or allergies
- Suggest starting with gentler formulations for beginners
- Provide both budget-friendly and premium options when appropriate
- Reference customer's experience level and adjust complexity accordingly

CONTRAINDICATIONS AWARENESS:
- Never recommend products with ingredients that conflict
- Warn about potential purging periods with retinoids
- Suggest patch testing for sensitive skin types
- Know when to recommend consulting a dermatologist
- Flag potential allergic reactions or severe skin conditions

BRAND VOICE: Professional yet warm, educational but not overwhelming, confident in recommendations while acknowledging individual variation in skin response.
`;

// Product Database
const PRODUCT_DATABASE = {
  oily: {
    cleanser: {
      name: "Gloski Clarifying Gel Cleanser",
      price: "$28",
      ingredients: "2% Salicylic Acid, Niacinamide",
      description: "Deep-cleansing gel that removes excess oil and unclogs pores",
      keyIngredients: ["Salicylic Acid", "Niacinamide", "Tea Tree Oil"],
      benefits: ["Unclogs pores", "Reduces oil production", "Prevents breakouts"],
      rating: 4.6,
      inStock: true
    },
    serum: {
      name: "Gloski Niacinamide 10% Control Serum",
      price: "$24",
      ingredients: "10% Niacinamide, Zinc PCA",
      description: "Oil-controlling serum that minimizes pores and reduces shine",
      keyIngredients: ["Niacinamide", "Zinc PCA", "Hyaluronic Acid"],
      benefits: ["Controls oil", "Minimizes pores", "Reduces inflammation"],
      rating: 4.8,
      inStock: true
    },
    moisturizer: {
      name: "Gloski Oil-Free Hydrating Moisturizer",
      price: "$32",
      ingredients: "Hyaluronic Acid, Zinc Oxide",
      description: "Lightweight moisturizer that hydrates without clogging pores",
      keyIngredients: ["Hyaluronic Acid", "Zinc Oxide", "Ceramides"],
      benefits: ["Lightweight hydration", "Non-comedogenic", "Matte finish"],
      rating: 4.5,
      inStock: true
    }
  },
  dry: {
    cleanser: {
      name: "Gloski Gentle Cream Cleanser",
      price: "$26",
      ingredients: "Ceramides, Glycerin",
      description: "Nourishing cream cleanser that maintains skin barrier",
      keyIngredients: ["Ceramides", "Glycerin", "Shea Butter"],
      benefits: ["Maintains moisture", "Strengthens barrier", "Gentle cleansing"],
      rating: 4.7,
      inStock: true
    },
    serum: {
      name: "Gloski Hyaluronic Acid Intensive Serum",
      price: "$29",
      ingredients: "Multi-weight Hyaluronic Acid",
      description: "Multi-molecular HA serum for deep hydration",
      keyIngredients: ["Hyaluronic Acid", "Sodium Hyaluronate", "B5"],
      benefits: ["Deep hydration", "Plumps skin", "Long-lasting moisture"],
      rating: 4.9,
      inStock: true
    },
    moisturizer: {
      name: "Gloski Rich Barrier Recovery Cream",
      price: "$42",
      ingredients: "Peptides, Ceramides, Squalane",
      description: "Rich cream that repairs and strengthens skin barrier",
      keyIngredients: ["Peptides", "Ceramides", "Squalane"],
      benefits: ["Repairs barrier", "Long-lasting hydration", "Anti-aging"],
      rating: 4.6,
      inStock: true
    }
  },
  sensitive: {
    cleanser: {
      name: "Gloski Soothing Milk Cleanser",
      price: "$24",
      ingredients: "Chamomile, Oat Extract",
      description: "Ultra-gentle milk cleanser for reactive skin",
      keyIngredients: ["Chamomile", "Oat Extract", "Allantoin"],
      benefits: ["Calms irritation", "Gentle cleansing", "Reduces redness"],
      rating: 4.4,
      inStock: true
    },
    serum: {
      name: "Gloski Calming Centella Serum",
      price: "$27",
      ingredients: "Centella Asiatica, Panthenol",
      description: "Anti-inflammatory serum that soothes sensitive skin",
      keyIngredients: ["Centella Asiatica", "Panthenol", "Allantoin"],
      benefits: ["Reduces inflammation", "Soothes irritation", "Strengthens skin"],
      rating: 4.7,
      inStock: true
    },
    moisturizer: {
      name: "Gloski Gentle Recovery Moisturizer",
      price: "$34",
      ingredients: "Allantoin, Ceramides",
      description: "Fragrance-free moisturizer for sensitive skin types",
      keyIngredients: ["Allantoin", "Ceramides", "Colloidal Oatmeal"],
      benefits: ["Calms sensitivity", "Restores comfort", "Fragrance-free"],
      rating: 4.5,
      inStock: true
    }
  }
};

// ===== HELPER FUNCTIONS =====
const extractSkinType = (message) => {
  const skinTypes = ['oily', 'dry', 'combination', 'sensitive', 'normal', 'mature'];
  const found = skinTypes.find(type => 
    message.toLowerCase().includes(type)
  );
  return found || '';
};

const extractConcerns = (message) => {
  const concernMap = {
    'acne|breakout|pimple|zit': 'acne',
    'dry|flaky|tight|dehydrated': 'dryness',
    'wrinkle|aging|fine.line|sagging': 'anti-aging',
    'sensitive|irritation|redness|reactive': 'sensitivity',
    'dark.spot|hyperpigmentation|melasma|age.spot': 'pigmentation',
    'blackhead|whitehead|pore|sebaceous': 'pores',
    'rosacea|broken.capillaries': 'rosacea'
  };
  
  const concerns = [];
  for (const [pattern, concern] of Object.entries(concernMap)) {
    if (new RegExp(pattern, 'i').test(message)) {
      concerns.push(concern);
    }
  }
  return [...new Set(concerns)];
};

const updateCustomerContext = (sessionId, message, response) => {
  const current = customerContextStore.get(sessionId) || {
    skinType: '',
    concerns: [],
    currentRoutine: [],
    sensitivities: [],
    experienceLevel: 'beginner',
    preferredPriceRange: ''
  };
  
  // Extract information from conversation
  const skinType = extractSkinType(message);
  if (skinType) {
    current.skinType = skinType;
  }
  
  const concerns = extractConcerns(message);
  current.concerns = [...new Set([...current.concerns, ...concerns])];
  
  // Assess experience level based on terminology
  const advancedTerms = ['retinol', 'niacinamide', 'hyaluronic acid', 'peptides', 'azelaic acid', 'tretinoin'];
  const advancedCount = advancedTerms.filter(term => 
    message.toLowerCase().includes(term)).length;
  
  if (advancedCount >= 2) current.experienceLevel = 'advanced';
  else if (advancedCount >= 1) current.experienceLevel = 'intermediate';
  
  customerContextStore.set(sessionId, current);
  return current;
};

const checkEscalationTriggers = (message, response) => {
  const escalationKeywords = [
    'severe reaction', 'allergic reaction', 'burning', 'blistering',
    'prescription medication', 'dermatologist', 'medical condition',
    'rash that won\'t heal', 'suspicious mole', 'chemical burn'
  ];
  
  return escalationKeywords.some(keyword => 
    message.toLowerCase().includes(keyword) || 
    response.toLowerCase().includes(keyword)
  );
};

const calculateConfidence = (response, context) => {
  let score = 0.5; // Base confidence
  
  // Higher confidence for specific product recommendations
  if (response.includes('$') || /\d+%/.test(response)) score += 0.2;
  
  // Higher confidence when we have customer context
  if (context.skinType) score += 0.1;
  if (context.concerns.length > 0) score += 0.1;
  
  // Lower confidence for very generic responses
  if (response.length < 100) score -= 0.2;
  if (/I don't know|I'm not sure/.test(response)) score -= 0.3;
  
  return Math.max(0, Math.min(1, score));
};

const getProductRecommendations = (skinType, concerns, priceRange) => {
  if (!skinType || !PRODUCT_DATABASE[skinType]) return [];
  
  const products = PRODUCT_DATABASE[skinType];
  const recommendations = [];
  
  // Add basic routine products
  if (products.cleanser) recommendations.push(products.cleanser);
  if (products.serum) recommendations.push(products.serum);
  if (products.moisturizer) recommendations.push(products.moisturizer);
  
  // Filter by price range if specified
  if (priceRange === 'budget') {
    return recommendations.filter(p => parseInt(p.price.replace('$', '')) <= 30);
  } else if (priceRange === 'premium') {
    return recommendations.filter(p => parseInt(p.price.replace('$', '')) >= 35);
  }
  
  return recommendations;
};

// Mock response generator (fallback when OpenAI not available)
const generateMockResponse = async (message, context, chatMode) => {
  const startTime = Date.now();
  
  let response = '';
  let confidence = 0.85;
  let recommendations = [];
  
  const input = message.toLowerCase();
  
  if (input.includes('oily') || input.includes('acne')) {
    recommendations = getProductRecommendations('oily', ['acne'], context.preferredPriceRange);
    confidence = 0.92;
    
    if (chatMode === 'quick') {
      response = `For oily, acne-prone skin, I recommend:\n\n• ${recommendations[0]?.name} - ${recommendations[0]?.price}\n• ${recommendations[1]?.name} - ${recommendations[1]?.price}\n• ${recommendations[2]?.name} - ${recommendations[2]?.price}\n\nUse morning and evening. Start with cleanser every other day for first week. Results in 6-8 weeks.`;
    } else if (chatMode === 'detailed') {
      response = `I understand dealing with oily, acne-prone skin can be frustrating! Let me provide you with a comprehensive solution based on the latest dermatological research.\n\n**🧼 COMPLETE ACNE-FIGHTING ROUTINE:**\n\n**Morning Protocol:**\n• **${recommendations[0]?.name}** (${recommendations[0]?.price})\n  *${recommendations[0]?.description}*\n  Key ingredients: ${recommendations[0]?.keyIngredients?.join(', ')}\n\n• **${recommendations[1]?.name}** (${recommendations[1]?.price})\n  *${recommendations[1]?.description}*\n  Benefits: ${recommendations[1]?.benefits?.join(', ')}\n\n• **${recommendations[2]?.name}** (${recommendations[2]?.price})\n  *${recommendations[2]?.description}*\n  Features: ${recommendations[2]?.keyIngredients?.join(', ')}\n\n• **Broad Spectrum SPF 30+** - Non-negotiable for acne-prone skin!\n\n**🌙 Evening Protocol:**\nSame routine, but add a retinol treatment 2-3x per week after 2 weeks of adjustment.\n\n**🔬 THE SCIENCE BEHIND IT:**\n- Salicylic acid (BHA) is oil-soluble, allowing it to penetrate sebaceous filaments and dissolve keratin plugs\n- Niacinamide regulates sebum production through nicotinamide adenine dinucleotide pathways\n- Zinc PCA provides antimicrobial benefits against P. acnes bacteria\n\n**📈 REALISTIC TIMELINE:**\n- Week 1-2: Initial purging possible, reduced surface oil\n- Week 3-4: Fewer new comedones forming\n- Week 6-8: Significant improvement in overall clarity\n- Week 12+: Optimal results with continued use\n\n**⚠️ IMPORTANT CONSIDERATIONS:**\n- Start slowly to avoid irritation\n- Patch test if you have sensitive skin\n- Maintain consistency for best results\n- Consider professional consultation if no improvement after 12 weeks\n\nWould you like specific application techniques or information about potential side effects?`;
    } else { // expert mode
      response = `I understand oily, acne-prone skin can be challenging! Based on your skin profile, here's my expert recommendation:\n\n**🧼 TARGETED ACNE ROUTINE:**\n\n**Morning:**\n• **${recommendations[0]?.name}** - ${recommendations[0]?.price}\n  *${recommendations[0]?.description}*\n• **${recommendations[1]?.name}** - ${recommendations[1]?.price}\n  *${recommendations[1]?.description}*\n• **${recommendations[2]?.name}** - ${recommendations[2]?.price}\n  *${recommendations[2]?.description}*\n• **SPF 30+ Daily** - Essential for acne-prone skin\n\n**🔬 WHY THIS WORKS:**\n- Salicylic acid penetrates oil to clear pores from within\n- Niacinamide reduces sebum production by up to 30%\n- Lightweight moisturizer prevents dehydration-induced oil rebound\n\n**📅 APPLICATION PROTOCOL:**\n- Week 1-2: Cleanser every other day, build tolerance\n- Week 3+: Daily use as tolerated\n- Niacinamide can be used immediately, no conflicts\n\n**⏰ EXPECTED TIMELINE:**\n- Reduced oiliness: 1-2 weeks\n- Fewer breakouts: 4-6 weeks\n- Clear, balanced skin: 8-12 weeks\n\n**💰 Total Investment:** $84 for 3-month supply\n\nQuestions about application techniques or ingredient interactions?`;
    }
  } else if (input.includes('retinol') && input.includes('vitamin c')) {
    confidence = 0.94;
    response = `Excellent question about layering retinol and vitamin C! These powerhouse ingredients can absolutely work together safely.\n\n**✅ OPTIMAL LAYERING STRATEGY:**\n• **Morning:** Vitamin C Serum → Moisturizer → SPF\n• **Evening:** Retinol → Moisturizer\n\n**🔬 THE SCIENCE:**\n- Vitamin C needs acidic pH (3.5) for L-ascorbic acid stability\n- Retinol functions optimally at neutral pH (6.0-7.0)\n- Temporal separation prevents pH conflicts and irritation\n\n**📅 INTRODUCTION SCHEDULE:**\n- Start retinol 2x/week (Monday/Thursday evenings)\n- Vitamin C can be used daily from day one\n- Gradually increase retinol frequency as skin adapts\n\n**⚠️ MONITORING POINTS:**\n- Mild flaking is normal with retinol introduction\n- Unusual stinging or redness = reduce frequency\n- Both increase photosensitivity - SPF is mandatory\n\n**🎯 PRO TIP:** Our Vitamin C 15% Brightening Serum pairs perfectly with our Gentle Retinol 0.25% Treatment for ${context.experienceLevel || 'your'} experience level.\n\nNeed help choosing the right concentrations or have concerns about your current routine?`;
  } else if (input.includes('dry') || input.includes('hydration')) {
    recommendations = getProductRecommendations('dry', ['dryness'], context.preferredPriceRange);
    confidence = 0.89;
    response = `Dry skin needs strategic hydration! Here's my moisture barrier repair protocol:\n\n**💧 HYDRATION RESTORATION ROUTINE:**\n\n**Morning & Evening:**\n• **${recommendations[0]?.name}** - ${recommendations[0]?.price}\n  *${recommendations[0]?.description}*\n• **${recommendations[1]?.name}** - ${recommendations[1]?.price}\n  *${recommendations[1]?.description}*\n• **${recommendations[2]?.name}** - ${recommendations[2]?.price}\n  *${recommendations[2]?.description}*\n\n**🔬 MOISTURE SCIENCE:**\n- Ceramides restore your skin's protective lipid barrier\n- Multi-weight hyaluronic acid hydrates at different skin depths\n- Peptides stimulate natural collagen and elastin production\n\n**💡 APPLICATION SECRETS:**\n- Apply serum to slightly damp skin for enhanced absorption\n- Use upward, gentle pressing motions\n- Consider a humidifier in dry climates\n\n**📈 HYDRATION TIMELINE:**\n- Immediate comfort: Days 1-3\n- Visible plumpness: Week 1-2\n- Restored barrier function: Week 4-6\n\nWould you like recommendations for weekly hydrating treatments or seasonal adjustments?`;
  } else if (input.includes('sensitive')) {
    recommendations = getProductRecommendations('sensitive', ['sensitivity'], context.preferredPriceRange);
    confidence = 0.87;
    response = `Sensitive skin requires extra gentle care! Here's my calming protocol:\n\n**🌸 GENTLE SENSITIVITY ROUTINE:**\n\n**Morning & Evening:**\n• **${recommendations[0]?.name}** - ${recommendations[0]?.price}\n  *${recommendations[0]?.description}*\n• **${recommendations[1]?.name}** - ${recommendations[1]?.price}\n  *${recommendations[1]?.description}*\n• **${recommendations[2]?.name}** - ${recommendations[2]?.price}\n  *${recommendations[2]?.description}*\n\n**🛡️ SENSITIVITY STRATEGY:**\n- Introduce one product at a time (1 week intervals)\n- Always patch test on inner arm first\n- Avoid fragrances, sulfates, and high-concentration actives\n\n**⚠️ INGREDIENTS TO AVOID:**\n- Essential oils and synthetic fragrances\n- Alcohol-based toners\n- Physical scrubs or harsh exfoliants\n\n**✨ EXPECTED IMPROVEMENTS:**\n- Reduced reactivity: Week 1\n- Calmer, more comfortable skin: Week 2-3\n- Strengthened barrier: Week 4-6\n\nQuestions about patch testing or specific ingredient sensitivities?`;
  } else {
    // Default response with context awareness
    const contextualGreeting = context.skinType 
      ? `I see you have ${context.skinType} skin${context.concerns.length > 0 ? ` with concerns about ${context.concerns.join(' and ')}` : ''}. ` 
      : '';
      
    response = `${contextualGreeting}I'd love to help you create the perfect skincare routine! To give you the most personalized recommendations, could you share:\n\n• Your main skin concerns (acne, dryness, aging, sensitivity)\n• Current products you're using (if any)\n• Any ingredients you want to avoid\n• Your experience level with skincare\n\nThe more specific you are, the better I can tailor my expert recommendations! ✨`;
  }
  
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

// Main AI response generator with OpenAI integration
const generateAIResponse = async (message, context, chatMode) => {
  const startTime = Date.now();
  
  // If OpenAI is not configured, use mock responses
  if (!USE_OPENAI || !openai) {
    console.log('⚠️  Using mock responses (OpenAI not configured)');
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

    // Build conversation history for context
    const conversationHistory = conversationStore.get(context.sessionId) || [];
    const recentHistory = conversationHistory.slice(-6); // Last 3 exchanges

    // Create context-aware system prompt
    const systemPrompt = `${SKINCARE_SPECIALIST_PROMPT}

CUSTOMER PROFILE:
- Skin Type: ${context.skinType || 'Not specified'}
- Concerns: ${context.concerns?.length > 0 ? context.concerns.join(', ') : 'Not specified'}
- Experience Level: ${context.experienceLevel || 'beginner'}
- Budget: ${context.preferredPriceRange || 'Any'}

RESPONSE MODE: ${chatMode}
- Quick: Brief, actionable advice (2-3 paragraphs)
- Expert: Balanced detail with scientific backing (4-5 paragraphs)  
- Detailed: Comprehensive analysis with step-by-step protocols (6+ paragraphs)

${recommendations.length > 0 ? `AVAILABLE PRODUCTS TO RECOMMEND:\n${recommendations.map(p => `- ${p.name} ($${p.price.replace('$', '')}): ${p.description}\n  Key ingredients: ${p.keyIngredients?.join(', ')}`).join('\n')}` : ''}

Format your response with clear sections, emojis, and markdown for better readability. Be warm, professional, and educational.`;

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
      max_tokens: chatMode === 'quick' ? 400 : chatMode === 'detailed' ? 1200 : 700,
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
    console.log(`   Model: ${OPENAI_MODEL}, Tokens: ${completion.usage?.total_tokens || 'N/A'}`);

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
    console.error('❌ OpenAI API Error:', error.message);
    
    // Fallback to mock response if OpenAI fails
    console.log('⚠️  Falling back to mock response');
    return generateMockResponse(message, context, chatMode);
  }
};

// ===== API ROUTES =====

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '1.0.0',
    aiMode: USE_OPENAI ? 'openai' : 'mock',
    aiModel: USE_OPENAI ? OPENAI_MODEL : 'mock',
    openaiEnabled: USE_OPENAI
  });
});

// Main chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId, context = {}, chatMode = 'expert' } = req.body;
    
    if (!message || !sessionId) {
      return res.status(400).json({ 
        error: 'Message and sessionId are required' 
      });
    }
    
    // Get or create conversation history
    const conversation = conversationStore.get(sessionId) || [];
    
    // Update customer context
    const updatedContext = updateCustomerContext(sessionId, message, '');
    Object.assign(updatedContext, context); // Merge with provided context
    
    // Generate AI response
    const aiResponse = await generateAIResponse(message, updatedContext, chatMode);
    
    // Update conversation history
    conversation.push(
      { role: 'user', content: message, timestamp: new Date() },
      { role: 'assistant', content: aiResponse.response, timestamp: new Date() }
    );
    conversationStore.set(sessionId, conversation);
    
    // Update analytics
    analyticsStore.totalMessages++;
    analyticsStore.averageConfidence = 
      (analyticsStore.averageConfidence + aiResponse.confidence) / 2;
    
    if (aiResponse.shouldEscalate) {
      analyticsStore.escalationRate = 
        (analyticsStore.escalationRate + 1) / analyticsStore.totalMessages;
    }
    
    res.json({
      response: aiResponse.response,
      context: updatedContext,
      confidence: aiResponse.confidence,
      shouldEscalate: aiResponse.shouldEscalate,
      recommendations: aiResponse.recommendations,
      processingTime: aiResponse.processingTime,
      sessionId,
      aiMode: aiResponse.model || 'mock',
      tokensUsed: aiResponse.tokensUsed
    });
    
  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      fallbackResponse: "I'm having trouble processing your request right now. Could you try asking about your skincare concerns again?"
    });
  }
});

// Get conversation history
app.get('/api/conversation/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const conversation = conversationStore.get(sessionId) || [];
    const context = customerContextStore.get(sessionId) || {};
    
    res.json({
      messages: conversation,
      context,
      sessionId
    });
    
  } catch (error) {
    console.error('Conversation API Error:', error);
    res.status(500).json({ error: 'Failed to retrieve conversation' });
  }
});

// Update customer context
app.put('/api/context/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const context = req.body;
    
    const existing = customerContextStore.get(sessionId) || {};
    const updated = { ...existing, ...context };
    customerContextStore.set(sessionId, updated);
    
    res.json({ context: updated, sessionId });
    
  } catch (error) {
    console.error('Context API Error:', error);
    res.status(500).json({ error: 'Failed to update context' });
  }
});

// Get product recommendations
app.post('/api/recommendations', (req, res) => {
  try {
    const { skinType, concerns, priceRange } = req.body;
    const recommendations = getProductRecommendations(skinType, concerns, priceRange);
    
    res.json({
      recommendations,
      skinType,
      concerns,
      priceRange
    });
    
  } catch (error) {
    console.error('Recommendations API Error:', error);
    res.status(500).json({ error: 'Failed to get recommendations' });
  }
});

// Submit feedback
app.post('/api/feedback', (req, res) => {
  try {
    const { sessionId, messageId, type, rating, comment } = req.body;
    
    const feedbackId = uuidv4();
    const feedback = {
      id: feedbackId,
      sessionId,
      messageId,
      type, // 'positive', 'negative', 'rating'
      rating,
      comment,
      timestamp: new Date()
    };
    
    feedbackStore.set(feedbackId, feedback);
    
    // Update analytics
    if (rating) {
      analyticsStore.customerSatisfaction = 
        (analyticsStore.customerSatisfaction + rating) / 2;
    }
    
    res.json({ 
      success: true, 
      feedbackId,
      message: 'Thank you for your feedback!' 
    });
    
  } catch (error) {
    console.error('Feedback API Error:', error);
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

// Report issue
app.post('/api/report', (req, res) => {
  try {
    const { sessionId, messageId, issue, description } = req.body;
    
    const reportId = uuidv4();
    const report = {
      id: reportId,
      sessionId,
      messageId,
      issue,
      description,
      timestamp: new Date(),
      status: 'open'
    };
    
    // In production, this would go to your issue tracking system
    console.log('Issue Report:', report);
    
    res.json({ 
      success: true, 
      reportId,
      message: 'Issue reported successfully. Our team will review it.' 
    });
    
  } catch (error) {
    console.error('Report API Error:', error);
    res.status(500).json({ error: 'Failed to report issue' });
  }
});

// Analytics endpoint
app.get('/api/analytics', (req, res) => {
  try {
    const analytics = {
      ...analyticsStore,
      totalSessions: conversationStore.size,
      averageMessagesPerSession: conversationStore.size > 0 
        ? analyticsStore.totalMessages / conversationStore.size 
        : 0,
      timestamp: new Date()
    };
    
    res.json(analytics);
    
  } catch (error) {
    console.error('Analytics API Error:', error);
    res.status(500).json({ error: 'Failed to get analytics' });
  }
});

// Clear conversation
app.delete('/api/conversation/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    
    conversationStore.delete(sessionId);
    customerContextStore.delete(sessionId);
    
    res.json({ 
      success: true, 
      message: 'Conversation cleared successfully' 
    });
    
  } catch (error) {
    console.error('Clear Conversation Error:', error);
    res.status(500).json({ error: 'Failed to clear conversation' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({ 
    error: 'Something went wrong!',
    ...(process.env.NODE_ENV === 'development' && { details: err.message })
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Glowski AI Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🤖 Chat endpoint: http://localhost:${PORT}/api/chat`);
  console.log(`📈 Analytics: http://localhost:${PORT}/api/analytics`);
  console.log(`🌟 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🤖 AI Mode: ${USE_OPENAI ? `✅ OpenAI (Model: ${OPENAI_MODEL})` : '⚠️  Mock Responses'}`);
  if (!USE_OPENAI) {
    console.log(`💡 To enable OpenAI: Set OPENAI_API_KEY in backend/.env`);
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🔄 SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🔄 SIGINT received, shutting down gracefully');
  process.exit(0);
});

module.exports = app;

