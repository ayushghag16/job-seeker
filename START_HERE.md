# 🎯 JobHub - Complete Job Finding Platform

## 📦 What's Included

This is a **production-ready job finding website** with separate interfaces for job seekers and employers. Everything you need is included!

### ✨ Features Implemented

#### 👤 Job Seekers
- ✅ User registration and authentication
- ✅ Profile management (title, skills)
- ✅ Browse all job listings
- ✅ Advanced search (title, location, job type)
- ✅ Apply to jobs in one click
- ✅ Track application status
- ✅ View saved jobs
- ✅ Application history dashboard

#### 💼 Employers
- ✅ Company registration and authentication
- ✅ Manage company profile (name, industry, website)
- ✅ Post job listings with detailed descriptions
- ✅ Manage job postings
- ✅ View all applicants
- ✅ Accept/reject applications
- ✅ Track number of applications per job
- ✅ Analytics dashboard

#### 🔐 Security & Authentication
- ✅ Password hashing (bcryptjs)
- ✅ JWT token-based authentication
- ✅ Protected API endpoints
- ✅ Session management

#### 🎨 User Interface
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern, clean UI with gradients
- ✅ Smooth animations and transitions
- ✅ Dark-friendly color scheme
- ✅ Intuitive navigation
- ✅ Modal dialogs for detailed views

## 🗂️ Project Structure

```
Job-seeker/
├── 📄 README.md              # Complete documentation
├── 📋 SETUP.md              # Setup instructions
├── 🚀 quick-start.bat       # Windows quick start
├── 🚀 quick-start.sh        # Linux/Mac quick start
│
├── 📁 frontend/             # Frontend (HTML, CSS, JS)
│   ├── index.html           # Landing page
│   ├── login.html           # Login page
│   ├── register.html        # Registration page
│   ├── job-listings.html    # Job search page
│   ├── jobseeker-dashboard.html    # Job seeker dashboard
│   ├── employer-dashboard.html     # Employer dashboard
│   ├── post-job.html        # Post job form
│   ├── 📁 css/
│   │   ├── style.css        # Global styles
│   │   └── dashboard.css    # Dashboard styles
│   └── 📁 js/
│       ├── auth.js          # Auth logic
│       ├── jobs.js          # Job functions
│       └── dashboard.js     # Dashboard logic
│
└── 📁 backend/              # Node.js/Express Backend
    ├── package.json         # Dependencies
    ├── server.js            # Main server
    ├── .env                 # Environment config
    ├── 📁 data/
    │   ├── users.json       # User database
    │   ├── jobs.json        # Jobs database
    │   └── applications.json # Applications database
    └── 📁 routes/
        ├── auth.js          # Auth endpoints
        ├── users.js         # User endpoints
        ├── jobs.js          # Job endpoints
        └── applications.js  # Application endpoints
```

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Modern web browser

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Start Backend Server
```bash
npm start
```
Server runs on: **http://localhost:3000**

### Step 3: Start Frontend (in new terminal)
```bash
cd frontend

# Option 1: Python
python -m http.server 8000

# Option 2: http-server
npx http-server

# Option 3: VS Code Live Server (right-click index.html)
```

### Step 4: Open in Browser
Visit: **http://localhost:8000**

## 📱 How to Use

### For Job Seekers

1. **Sign Up**
   - Go to home page → "I'm Looking for a Job"
   - Enter: name, email, password, title, skills
   - Click "Create Account"

2. **Browse Jobs**
   - Search by job title, location, or type
   - Click on job card to see full details
   - Click "Apply Now" to submit application

3. **Manage Applications**
   - Go to Dashboard → "Applications"
   - View application status
   - See all your submitted applications

4. **Update Profile**
   - Dashboard → "Profile" → "Edit Profile"
   - Update your title and skills

### For Employers

1. **Sign Up**
   - Go to home page → "I'm Hiring"
   - Enter: name, email, password, company, industry, website
   - Click "Create Account"

2. **Post a Job**
   - Dashboard → "Post New Job"
   - Fill: title, type, location, salary, description, skills
   - Click "Post Job"

3. **Manage Applicants**
   - Dashboard → "Applications"
   - View all applicants for your jobs
   - Accept or reject each application

4. **View Job Stats**
   - Dashboard → "Posted Jobs"
   - See number of active jobs
   - See total applications received

## 🔗 API Endpoints

### Authentication
```
POST   /api/auth/register    - Register new user
POST   /api/auth/login       - Login user
```

### Jobs
```
GET    /api/jobs             - Get all jobs
POST   /api/jobs             - Create new job
GET    /api/jobs/search      - Search jobs
GET    /api/jobs/:id         - Get job details
GET    /api/jobs/user/my-jobs - Get my jobs (employer)
PUT    /api/jobs/:id         - Update job
DELETE /api/jobs/:id         - Delete job
```

### Users
```
GET    /api/users/profile    - Get my profile
PUT    /api/users/profile    - Update profile (job seeker)
PUT    /api/users/company    - Update company (employer)
```

### Applications
```
POST   /api/applications     - Submit application
GET    /api/applications/my-applications  - Get my applications
GET    /api/applications/all-applicants   - Get all applicants (employer)
PUT    /api/applications/:id - Accept/reject application
```

## 🎨 UI Components & Pages

| Page | Purpose | User Type |
|------|---------|-----------|
| index.html | Landing page | All |
| register.html | Create account | New users |
| login.html | Sign in | Existing users |
| job-listings.html | Browse jobs | Job Seekers |
| jobseeker-dashboard.html | Profile & applications | Job Seekers |
| employer-dashboard.html | Manage jobs & applicants | Employers |
| post-job.html | Create job listing | Employers |

## 💾 Data Storage

All data is stored in JSON files:
- **Users**: `backend/data/users.json`
- **Jobs**: `backend/data/jobs.json`
- **Applications**: `backend/data/applications.json`

**Note:** You can upgrade to MongoDB, PostgreSQL, or any database - the backend is structured to support it!

## 🧪 Testing the Application

### Quick Test - Use These Credentials

**Job Seeker Account (Ready to Use):**
```
Email: testseeker@example.com
Password: test123
```

**Sample Employer Accounts (Ready to Use):**
```
Email: careers@techcorp.com
Email: hr@innovatelabs.com
Email: jobs@cloudnet.io
Email: recruit@datavision.com
Email: apply@designstudio.co
Password (all): test123
```

### Test Workflow

1. **Login** with testseeker@example.com / test123
2. **Browse Jobs** - Click "Browse Jobs" to see all 10 sample jobs
3. **Apply to Job** - Click on a job card and apply
4. **View Applications** - Check your applications status in dashboard
5. **Or Register New Accounts** - Use the registration form to create your own

## 🛠️ Customization

### Change Port Numbers
**Backend:** Edit `backend/.env` → `PORT=3000`
**Frontend:** Use different port when starting (e.g., `python -m http.server 9000`)

### Customize Styling
- `frontend/css/style.css` - Global styles
- `frontend/css/dashboard.css` - Dashboard styles
- Color variables in `:root` section

### Add Features
1. Edit relevant frontend HTML file
2. Add JavaScript logic in corresponding JS file
3. Create backend route if needed
4. Test with backend running

## 📊 File Sizes

- Frontend: ~150KB (uncompressed)
- Backend: ~50KB (uncompressed)
- Total: ~200KB (very lightweight!)

## ⚙️ Technology Stack

**Frontend:**
- HTML5, CSS3, ES6+ JavaScript
- Vanilla JS (no frameworks)
- Fetch API for HTTP requests
- LocalStorage for session management

**Backend:**
- Node.js runtime
- Express.js web framework
- bcryptjs for password hashing
- JWT for authentication
- JSON file storage
- CORS enabled for cross-origin requests

**Tools & Libraries:**
- npm (package manager)
- nodemon (development)
- Postman (API testing - optional)

## 🔒 Security Notes

- Passwords are hashed with bcryptjs
- JWT tokens expire in 7 days
- API endpoints require authentication
- User data is never exposed in responses
- CORS configured for frontend access

**For Production:**
- Use environment variables for secrets
- Implement database encryption
- Add rate limiting
- Use HTTPS
- Add input validation & sanitization
- Implement refresh tokens

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000  # Windows
lsof -i :3000  # Mac/Linux

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Can't login
- Make sure backend is running (`npm start`)
- Verify email and password are correct
- Check Network tab in DevTools

### Frontend shows "Loading..."
- Backend API must be accessible
- Check browser console (F12) for errors
- Ensure CORS is working

### Data not persisting
- Check if `/backend/data/` folder exists
- Ensure write permissions on JSON files
- Restart backend server

## 📚 Learning Resources

- [Express.js Docs](https://expressjs.com/)
- [JWT Authentication](https://jwt.io/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [REST API Best Practices](https://restfulapi.net/)

## 🚀 Deployment Options

### Frontend
- **Netlify** - Drag & drop deploy
- **Vercel** - GitHub integration
- **GitHub Pages** - Free hosting
- **AWS S3** - Static site hosting
- **Any web server** - Apache, Nginx

### Backend
- **Heroku** - Easy deployment
- **Railway.app** - Modern alternative
- **Render** - Free tier available
- **Replit** - Quick hosting
- **AWS, Azure, GCP** - Enterprise options

## 📞 Support & Documentation

- **README.md** - Full documentation
- **SETUP.md** - Detailed setup guide
- **Code comments** - Throughout the codebase
- **Inline documentation** - In JavaScript files

## 🎯 Future Enhancements

- [ ] Database migration (MongoDB/PostgreSQL)
- [ ] Email notifications
- [ ] Resume/CV upload
- [ ] Advanced filtering
- [ ] Messaging system
- [ ] User ratings
- [ ] Admin panel
- [ ] Payment integration
- [ ] Social login
- [ ] Dark mode

## 📄 License

MIT License - Free to use for personal and commercial projects

## 🎉 You're All Set!

Your complete job finding platform is ready to use!

**Next Steps:**
1. Follow the Quick Start Guide above
2. Create test accounts
3. Post a job and apply
4. Explore all features
5. Customize as needed
6. Deploy to production

---

**Happy building! 🚀**

For questions or issues, check SETUP.md or README.md
