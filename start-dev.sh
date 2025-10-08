#!/bin/bash

# Unix/Linux/Mac shell script to start both frontend and backend

echo "========================================"
echo "  GlowSkin AI - Development Mode"
echo "========================================"
echo ""
echo "Starting backend server on port 3001..."

# Start backend in background
cd backend && npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

echo "Starting frontend server on port 3000..."
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Go back to root directory
cd ..

# Start frontend (this will run in foreground)
npm start

# When frontend is stopped, also stop backend
kill $BACKEND_PID

