#!/bin/bash
# Quick Start Script for JobHub

echo "🚀 Starting JobHub Application..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js is installed"
echo ""

# Navigate to backend
cd backend

echo "📦 Installing backend dependencies..."
npm install

echo ""
echo "🌐 Starting backend server..."
npm start &
BACKEND_PID=$!

echo ""
echo "✅ Backend started on http://localhost:3000"
echo ""
echo "⏳ Waiting for backend to start..."
sleep 3

echo ""
echo "🎯 To start the frontend:"
echo "   1. Open a new terminal"
echo "   2. Navigate to the 'frontend' folder"
echo "   3. Run one of these commands:"
echo "      - Using Python 3: python -m http.server 8000"
echo "      - Using http-server: npx http-server"
echo "      - Or use VS Code Live Server extension"
echo ""
echo "📱 Then open your browser and go to:"
echo "   http://localhost:8000 (or the port shown)"
echo ""
echo "💡 Backend is running at: http://localhost:3000/api"
echo ""
echo "Press Ctrl+C to stop the backend server"

wait $BACKEND_PID
