@echo off
REM Start JobHub Servers - Backend and Frontend

echo.
echo ========================================
echo   🚀 JobHub - Starting Servers
echo ========================================
echo.

REM Kill any existing node processes
taskkill /F /IM node.exe 2>nul
taskkill /F /IM python.exe 2>nul

REM Wait a moment
timeout /t 1 /nobreak

REM Start backend in a new window
echo Starting Backend on http://localhost:3000...
start "JobHub Backend" /D "%cd%\backend" cmd /k "node server.js"

REM Wait for backend to start
timeout /t 2 /nobreak

REM Start frontend in a new window
echo Starting Frontend on http://localhost:8000...
start "JobHub Frontend" /D "%cd%\frontend" cmd /k "python -m http.server 8000"

REM Wait and show summary
timeout /t 2 /nobreak
cls

echo.
echo ========================================
echo   ✅ JobHub Servers Started!
echo ========================================
echo.
echo 📱 Frontend: http://localhost:8000
echo 🔌 Backend:  http://localhost:3000/api
echo.
echo 🔐 Test Credentials:
echo    Email: testseeker@example.com
echo    Password: test123
echo.
echo ========================================
echo.
pause
