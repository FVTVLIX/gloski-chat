# 🌟 GlowSkin AI Chat - Intelligent Skincare Assistant

An AI-powered skincare consultation chatbot that provides personalized product recommendations and expert skincare advice. Built with React, Node.js, Express, and TailwindCSS.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-19.1.1-blue.svg)

## ✨ Features

### 🤖 Intelligent AI Assistant
- **Contextual Understanding**: Analyzes user messages to extract skin type, concerns, and preferences
- **Personalized Recommendations**: Provides tailored product suggestions based on individual needs
- **Multi-Mode Responses**: Choose between Quick, Expert, or Detailed response styles
- **Confidence Scoring**: Each response includes an AI confidence indicator
- **Smart Escalation**: Automatically flags medical concerns for human review

### 💬 Advanced Chat Interface
- **Real-time Messaging**: Instant responses with typing indicators
- **Message History**: Persistent conversation tracking
- **Quick Suggestions**: Pre-built queries to get started quickly
- **Rich Product Cards**: Detailed product information with ratings, ingredients, and benefits
- **Feedback System**: Like/dislike and detailed feedback options

### 🎨 Beautiful UI/UX
- **Modern Design**: Gradient-rich, responsive interface
- **Dark/Light Themes**: (Coming soon)
- **Mobile Responsive**: Works seamlessly on all devices
- **Smooth Animations**: Framer Motion powered transitions
- **Custom Scrollbars**: Styled for a premium feel

### 📊 User Profiling
- **Skin Type Detection**: Automatically identifies skin type from conversation
- **Concern Tracking**: Monitors and remembers user's skincare concerns
- **Experience Level**: Adapts recommendations based on user expertise
- **Budget Preferences**: Filters products by price range
- **Profile Progress**: Visual indicator of profile completion

### 🔧 Developer Features
- **In-Memory Storage**: Fast development without database setup
- **RESTful API**: Well-structured endpoints for all operations
- **Rate Limiting**: Built-in protection against abuse
- **Error Handling**: Comprehensive error management
- **Health Checks**: Monitoring endpoints for uptime tracking
- **Analytics Dashboard**: Track usage metrics and performance

## 🚀 Quick Start

### Prerequisites
- Node.js (v16.0.0 or higher)
- npm (v8.0.0 or higher)

### Installation

1. **Clone the repository**
   ```bash
   cd gloski-chat
   ```

2. **Install all dependencies**
   ```bash
   node package-scripts.js install-all
   ```

3. **Start development servers**

   **Windows:**
   ```bash
   start-dev.bat
   ```

   **Mac/Linux:**
   ```bash
   chmod +x start-dev.sh
   ./start-dev.sh
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Health Check: http://localhost:3001/api/health

That's it! The application should now be running. 🎉

## 📖 Detailed Documentation

For detailed setup instructions, troubleshooting, and development guides, see [SETUP.md](./SETUP.md).

## 🏗️ Architecture

### Frontend (React)
```
src/
├── components/          # Reusable UI components
│   ├── SkincareChat.js      # Main chat interface
│   ├── MessageBubble.js     # Individual message display
│   ├── QuickSuggestions.js  # Starter questions
│   ├── SettingsPanel.js     # User preferences
│   ├── ContextDisplay.js    # Profile summary
│   └── TypingIndicator.js   # Loading animation
├── hooks/              # Custom React hooks
│   └── useChat.js          # Chat state management
├── services/           # API integration
│   └── api.js              # Backend communication
└── utils/              # Helper functions
    └── helpers.js          # Utility functions
```

### Backend (Node.js/Express)
```
backend/
└── server.js           # Complete backend implementation
    ├── Express server setup
    ├── API routes
    ├── AI response generation
    ├── Product database
    ├── Context management
    └── Analytics tracking
```

## 🔌 API Endpoints

### Chat Operations
- `POST /api/chat` - Send message and get AI response
- `GET /api/conversation/:sessionId` - Retrieve conversation history
- `DELETE /api/conversation/:sessionId` - Clear conversation

### Context Management
- `PUT /api/context/:sessionId` - Update user profile
- `POST /api/recommendations` - Get product recommendations

### Analytics & Monitoring
- `GET /api/health` - Server health check
- `GET /api/analytics` - Usage statistics
- `POST /api/feedback` - Submit user feedback
- `POST /api/report` - Report issues

## 🎯 Usage Examples

### Basic Skincare Question
```
User: "I have oily skin and acne"
AI: Provides targeted routine with specific products,
    ingredient explanations, and application protocols
```

### Ingredient Interaction
```
User: "Can I use retinol with vitamin C?"
AI: Explains compatibility, optimal layering strategy,
    and provides introduction schedule
```

### Product Recommendations
```
User: "Recommend products for sensitive skin"
AI: Returns gentle product lineup with soothing ingredients,
    patch testing advice, and ingredients to avoid
```

## 🛠️ Development

### Run Frontend Only
```bash
npm start
```

### Run Backend Only
```bash
cd backend
npm run dev
```

### Run Both Servers
```bash
node package-scripts.js dev
```

### Environment Variables

**Frontend (`.env`):**
```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_NAME=GlowSkin AI Chat
REACT_APP_VERSION=1.0.0
```

**Backend (`backend/.env`):**
```env
PORT=3001
NODE_ENV=development
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 🧪 Testing

```bash
# Frontend tests
npm test

# Backend tests
cd backend
npm test
```

## 📦 Building for Production

```bash
# Build frontend
npm run build

# Start backend in production mode
cd backend
NODE_ENV=production npm start
```

## 🌐 Deployment

### Frontend (Vercel/Netlify)
1. Connect your Git repository
2. Set build command: `npm run build`
3. Set output directory: `build`
4. Add environment variable: `REACT_APP_API_URL=<your-backend-url>`

### Backend (Heroku/Railway/Render)
1. Connect your Git repository
2. Set root directory: `backend`
3. Set start command: `npm start`
4. Add environment variables from `backend/.env`

## 🔒 Security Considerations

- ✅ Helmet.js for security headers
- ✅ CORS configuration
- ✅ Rate limiting on API endpoints
- ✅ Input validation
- ✅ Error handling without exposing internals
- ⚠️ In-memory storage (use database for production)
- ⚠️ No authentication (add for production)

## 🗺️ Roadmap

- [ ] Integration with OpenAI/Anthropic APIs
- [ ] User authentication and accounts
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Product catalog CMS
- [ ] Image upload for skin analysis
- [ ] Multi-language support
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Admin dashboard
- [ ] A/B testing framework

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **FVTVLIX** - *Initial work* - [andman290@gmail.com](mailto:andman290@gmail.com)

## 🙏 Acknowledgments

- React team for the amazing framework
- TailwindCSS for the utility-first CSS framework
- Lucide React for beautiful icons
- Framer Motion for smooth animations
- Express.js community

## 📞 Support

If you have any questions or need help, please:
- 📧 Email: andman290@gmail.com
- 🐛 Open an issue on GitHub
- 📖 Check the [SETUP.md](./SETUP.md) documentation

## ⭐ Star History

If you find this project useful, please consider giving it a star! ⭐

---

**Made with ❤️ for beautiful, healthy skin**
