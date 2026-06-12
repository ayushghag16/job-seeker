# 🔧 JobHub Troubleshooting Guide

## Problem: Everything Loading Infinitely

### Quick Fixes (In Order)

#### 1. **Start Both Servers Properly** ✅
Double-click: `start-servers.bat` (in the job-seeker folder)

This will:
- Kill any existing processes
- Start backend on port 3000
- Start frontend on port 8000
- Show you the test credentials

#### 2. **If Servers Won't Start**

Check if ports are in use:
```powershell
netstat -ano | findstr ":3000"
netstat -ano | findstr ":8000"
```

Kill blocking processes:
```powershell
taskkill /F /IM node.exe
taskkill /F /IM python.exe
```

Then run `start-servers.bat` again.

#### 3. **Clear Browser Cache**
Press: `Ctrl + Shift + Delete` → Clear browsing data → Reload page

#### 4. **Check Servers Are Running**
- Backend: http://localhost:3000 (should show JSON message)
- Frontend: http://localhost:8000 (should show JobHub home page)

#### 5. **Try Different Browser**
- Chrome/Edge: Most reliable
- Firefox: Also works well
- Safari: Should work

## ✅ Correct Login Flow

1. Go to http://localhost:8000
2. Click **Login** (top right or in home page)
3. Enter:
   - Email: `testseeker@example.com`
   - Password: `test123`
   - User Type: **Job Seeker**
4. Click **Login button**
5. You should be redirected to dashboard
6. Click **Browse Jobs** in sidebar
7. All 10 jobs should appear instantly

## 🆘 If Still Not Working

### Check Browser Console (F12)
- Errors about "Cannot connect to localhost:3000" = Backend not running
- Errors about "404 Not Found" = File path issue
- Other errors = Please screenshot and share

### Verify Test User Exists
The file `backend/data/users.json` should contain user with:
```json
{
  "email": "testseeker@example.com",
  "password": "$2a$10$cwlYvZ9vkqosHQApUF1oUeHyRHDuxY2xNF/HRcm0SHTO5kLPe/5em",
  "userType": "jobseeker"
}
```

If not present, register a new account through the frontend.

## 📋 Server Status Commands

```powershell
# Check what's using port 3000
netstat -ano | findstr :3000

# Check what's using port 8000
netstat -ano | findstr :8000

# Kill all node processes
taskkill /F /IM node.exe

# Kill all python processes
taskkill /F /IM python.exe
```

## 🚀 Best Practice - Auto Start Tomorrow

Create a shortcut to `start-servers.bat` on your desktop, then:
1. Double-click the shortcut each time you work
2. Wait 3-5 seconds for both windows to appear
3. Both servers will be ready

## 📊 Your Current Setup

- ✅ Backend: Node.js + Express
- ✅ Frontend: HTML, CSS, JavaScript
- ✅ Database: JSON files (local)
- ✅ Authentication: JWT tokens
- ✅ Test Users: Pre-created and ready

**Everything is working - just need servers running!**
