@echo off
REM Quick Start Script for JobHub (Windows)

echo 🚀 Starting JobHub Application...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js is installed
echo.

REM Navigate to backend
cd backend

echo 📦 Installing backend dependencies...
call npm install

echo.
echo 🌐 Starting backend server...
start cmd /k npm start

echo ✅ Backend started on http://localhost:3000
echo.
echo To start the frontend:
echo   1. Open a new terminal/command prompt
echo   2. Navigate to the 'frontend' folder
echo   3. Run: python -m http.server 8000
echo   OR: npx http-server
echo.
echo Then open your browser and go to:
echo http://localhost:8000
echo.
echo Backend API runs at: http://localhost:3000/api
echo.
pause
