@echo off
REM Windows batch script to start both frontend and backend

echo ========================================
echo   GlowSkin AI - Development Mode
echo ========================================
echo.
echo Starting backend server on port 3001...
start "Backend Server" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak > NUL

echo Starting frontend server on port 3000...
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:3001
echo.
npm start

