#!/bin/bash

# GlowSkin AI - Production Start Script

echo "🚀 Starting GlowSkin AI Application..."

# Check if build directory exists
if [ ! -d "build" ]; then
    echo "📦 Building frontend..."
    npm run build
fi

# Start backend in background
echo "🔧 Starting backend server..."
cd backend && npm start &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend server
echo "🌐 Starting frontend server..."
cd ..
npx serve -s build -l 3000 &
FRONTEND_PID=$!

echo "✅ Application started successfully!"
echo "🌍 Frontend: http://localhost:3000"
echo "🔌 Backend API: http://localhost:3001"
echo "❤️  Health Check: http://localhost:3001/api/health"
echo ""
echo "Press Ctrl+C to stop all servers"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "👋 Goodbye!"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for processes
wait