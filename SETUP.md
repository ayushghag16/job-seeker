# Setting Up and Running JobHub

## ⚡ Quick Start (Windows)

1. **Open Command Prompt or PowerShell**
2. **Navigate to the project folder:**
   ```
   cd path\to\Job-seeker
   ```
3. **Run the quick start batch file:**
   ```
   quick-start.bat
   ```
4. **Backend will start automatically** on `http://localhost:3000`
5. **In a new terminal, start the frontend:**
   ```
   cd frontend
   python -m http.server 8000
   ```
   OR
   ```
   npx http-server
   ```
6. **Open browser:** `http://localhost:8000`

## 🐧 Quick Start (Mac/Linux)

1. **Open Terminal**
2. **Navigate to the project folder:**
   ```
   cd path/to/Job-seeker
   ```
3. **Make the script executable:**
   ```
   chmod +x quick-start.sh
   ```
4. **Run the quick start script:**
   ```
   ./quick-start.sh
   ```
5. **In another terminal, start the frontend:**
   ```
   cd frontend
   python3 -m http.server 8000
   ```
6. **Open browser:** `http://localhost:8000`

## 📋 Manual Setup

### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Option 1: Python 3
python -m http.server 8000

# Option 2: http-server (install if needed)
npx http-server

# Option 3: Use VS Code
# Install "Live Server" extension, then right-click index.html > "Open with Live Server"
```

## 🔐 Test Accounts

After running the app:

### Create a Job Seeker Account:
1. Go to http://localhost:8000
2. Click "Sign Up"
3. Select "I'm Looking for a Job"
4. Fill in details:
   - Name: John Developer
   - Email: john@example.com
   - Password: test123
   - Title: Software Engineer
   - Skills: JavaScript, React, Node.js

### Create an Employer Account:
1. Go to http://localhost:8000
2. Click "Sign Up"
3. Select "I'm Hiring"
4. Fill in details:
   - Name: Sarah Manager
   - Email: sarah@techcorp.com
   - Password: test123
   - Company: TechCorp Inc
   - Industry: Technology
   - Website: https://techcorp.com

## 🎯 What to Try First

1. **Create accounts** as both job seeker and employer
2. **As employer:** Post a job (Dashboard → Post New Job)
3. **As job seeker:** Browse and apply for jobs
4. **As employer:** View applications and accept/reject candidates
5. **As job seeker:** Check application status on dashboard

## 🛠️ Troubleshooting

### Backend won't start
- Make sure Node.js is installed: `node --version`
- Check if port 3000 is free
- Try: `npm install` in the backend folder

### Can't connect to backend from frontend
- Ensure backend is running on `http://localhost:3000`
- Check browser console (F12) for errors
- Verify CORS is enabled

### Frontend won't load
- Start a web server (see Frontend Setup above)
- Don't open `index.html` directly with double-click
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)

### Login/Register not working
- Backend must be running
- Check browser console for error messages
- Make sure you're using correct email format

## 📚 File Locations

- **Frontend files:** `/frontend/`
- **Backend API server:** `/backend/server.js`
- **Database (JSON):** `/backend/data/`
- **Routes:** `/backend/routes/`

## 🚀 API Endpoints Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Register new user |
| `/api/auth/login` | POST | Login user |
| `/api/jobs` | GET | Get all jobs |
| `/api/jobs` | POST | Post new job |
| `/api/jobs/search` | GET | Search jobs |
| `/api/jobs/:id` | GET | Get job details |
| `/api/users/profile` | GET | Get user profile |
| `/api/applications` | POST | Apply for job |
| `/api/applications/my-applications` | GET | Get my applications |

## 💡 Pro Tips

- **Organize your data:** Create multiple test accounts for testing different workflows
- **Clear data:** Delete JSON files in `/backend/data/` to reset everything
- **Browser DevTools:** Press F12 to debug frontend issues
- **Network Tab:** Check Network tab in DevTools to see API calls
- **Console:** Check browser console for JavaScript errors

## ✨ What's Included

✅ Complete user authentication  
✅ Job posting and management  
✅ Job search and filtering  
✅ Application tracking  
✅ Profile management  
✅ Responsive design  
✅ Modern UI with animations  
✅ Mobile-friendly interface  

## 📞 Need Help?

Check the README.md file for more detailed documentation!

---

**Happy Coding! 🎉**
