# GlowSkin AI Chat - Setup Guide

This document provides detailed instructions for setting up and running the GlowSkin AI Chat application.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16.0.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (v8.0.0 or higher) - comes with Node.js
- **Git** - [Download here](https://git-scm.com/)

To check if you have them installed:

```bash
node --version
npm --version
git --version
```

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

#### Windows:
```bash
# Install all dependencies
node package-scripts.js install-all

# Start development servers
start-dev.bat
```

#### Mac/Linux:
```bash
# Install all dependencies
node package-scripts.js install-all

# Make the script executable
chmod +x start-dev.sh

# Start development servers
./start-dev.sh
```

### Option 2: Manual Setup

#### Step 1: Install Frontend Dependencies

```bash
npm install
```

#### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

#### Step 3: Configure Environment Variables

The project comes with pre-configured environment files, but you can customize them if needed:

**Frontend (`.env` in root directory):**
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
LOG_LEVEL=info
```

#### Step 4: Start the Development Servers

You need to run both servers simultaneously.

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:3001`

**Terminal 2 - Frontend Server:**
```bash
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

## 📁 Project Structure

```
gloski-chat/
├── backend/              # Backend Node.js/Express server
│   ├── server.js        # Main server file with AI logic
│   ├── package.json     # Backend dependencies
│   └── .env            # Backend configuration
├── src/                 # Frontend React application
│   ├── components/     # React components
│   ├── hooks/          # Custom React hooks
│   ├── services/       # API services
│   ├── utils/          # Utility functions
│   ├── App.js          # Main App component
│   └── index.js        # Entry point
├── public/             # Static assets
├── package.json        # Frontend dependencies
├── tailwind.config.js  # Tailwind CSS configuration
└── .env               # Frontend configuration
```

## 🔧 Available Scripts

### Frontend Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Start Development | `npm start` | Runs the app in development mode on port 3000 |
| Build Production | `npm run build` | Creates an optimized production build |
| Run Tests | `npm test` | Launches the test runner |

### Backend Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Start Production | `npm start` | Starts the server in production mode |
| Start Development | `npm run dev` | Starts the server with auto-reload (nodemon) |
| Health Check | `npm run health` | Checks if the server is responding |

### Helper Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Install All | `node package-scripts.js install-all` | Installs all dependencies |
| Dev Mode | `node package-scripts.js dev` | Starts both servers |
| Health Check | `node package-scripts.js health` | Checks backend health |
| Help | `node package-scripts.js help` | Shows all available commands |

## 🌐 Accessing the Application

Once both servers are running:

- **Frontend UI**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health
- **Analytics**: http://localhost:3001/api/analytics

## 🧪 Testing the Application

1. Open your browser to `http://localhost:3000`
2. You should see the GlowSkin AI Chat interface
3. Try asking questions like:
   - "I have oily skin and acne, what should I use?"
   - "Can I use retinol with vitamin C?"
   - "My skin is very dry and tight"
   - "Recommend products for sensitive skin"

## 🛠️ Troubleshooting

### Port Already in Use

If you get an error that port 3000 or 3001 is already in use:

**Windows:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000
# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9
# Or for port 3001
lsof -ti:3001 | xargs kill -9
```

### Dependencies Installation Issues

If you encounter issues installing dependencies:

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
rm -rf backend/node_modules backend/package-lock.json

# Reinstall
node package-scripts.js install-all
```

### Backend Not Responding

1. Check if backend is running:
   ```bash
   node package-scripts.js health
   ```

2. Check backend logs in the terminal where it's running

3. Verify the backend is listening on port 3001:
   ```bash
   # Windows
   netstat -ano | findstr :3001
   
   # Mac/Linux
   lsof -i :3001
   ```

### Frontend Can't Connect to Backend

1. Verify the backend is running on port 3001
2. Check the `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:3001
   ```
3. Restart the frontend server after changing `.env` files

### TailwindCSS Styles Not Loading

If styles are not appearing correctly:

```bash
# Rebuild the CSS
npm run build

# Or restart the development server
# Press Ctrl+C and run npm start again
```

## 🔒 Security Notes

- This is a development setup with in-memory storage
- For production, consider:
  - Using a real database (MongoDB, PostgreSQL)
  - Implementing proper authentication
  - Setting up HTTPS
  - Using environment-specific configurations
  - Implementing rate limiting and security headers

## 📚 Next Steps

- Explore the codebase in `src/` and `backend/`
- Customize the AI responses in `backend/server.js`
- Add your own product database
- Integrate with OpenAI or Anthropic for real AI responses
- Deploy to production (Vercel for frontend, Heroku/Railway for backend)

## 💡 Tips

1. **Development Workflow**: Keep both terminal windows open to see logs from both servers
2. **Hot Reload**: The frontend automatically reloads when you make changes
3. **Backend Changes**: Using `npm run dev` in backend enables auto-restart with nodemon
4. **Browser DevTools**: Use React DevTools extension for debugging
5. **API Testing**: Use Postman or curl to test backend endpoints directly

## 🆘 Getting Help

If you encounter any issues not covered in this guide:

1. Check the console for error messages
2. Review the terminal logs for both servers
3. Ensure all prerequisites are properly installed
4. Try the troubleshooting steps above

## 📝 Additional Resources

- [React Documentation](https://react.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [TailwindCSS Documentation](https://tailwindcss.com/)
- [Node.js Documentation](https://nodejs.org/)

