# 🚀 JobHub - Job Finding Platform

A complete job finding website where job seekers can search and apply for jobs, and employers can post job listings and manage applications.

## Features

✨ **For Job Seekers:**
- Create and manage professional profiles
- Search jobs by title, skills, location, and job type
- Apply to job listings
- Track application status
- Save favorite jobs
- View application history

💼 **For Employers:**
- Create company profiles
- Post job listings with detailed descriptions
- Manage job applications from candidates
- Accept or reject applications
- View candidate profiles and skills
- Track number of applicants per job

## Tech Stack

**Frontend:**
- HTML5, CSS3, JavaScript
- Responsive design
- No dependencies required
- Modern UI with gradients and animations

**Backend:**
- Node.js & Express.js
- JWT Authentication
- bcryptjs for password hashing
- JSON file storage (easily upgradeable to database)

## Project Structure

```
Job-seeker/
├── frontend/
│   ├── index.html              # Landing page
│   ├── login.html              # Login page
│   ├── register.html           # Registration page
│   ├── job-listings.html       # Browse jobs
│   ├── jobseeker-dashboard.html # Job seeker dashboard
│   ├── employer-dashboard.html  # Employer dashboard
│   ├── post-job.html           # Post new job
│   ├── css/
│   │   ├── style.css           # Main styles
│   │   └── dashboard.css       # Dashboard styles
│   └── js/
│       ├── auth.js             # Authentication logic
│       ├── jobs.js             # Job listings logic
│       └── dashboard.js        # Dashboard logic
└── backend/
    ├── server.js               # Express server
    ├── package.json
    ├── .env                    # Environment variables
    ├── data/
    │   ├── users.json          # User data
    │   ├── jobs.json           # Job listings
    │   └── applications.json   # Applications
    └── routes/
        ├── auth.js             # Authentication endpoints
        ├── users.js            # User profile endpoints
        ├── jobs.js             # Job endpoints
        └── applications.js     # Application endpoints
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Backend Setup

1. **Navigate to backend folder:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the server:**
```bash
npm start
```
For development with auto-reload:
```bash
npm run dev
```

The API server will start on `http://localhost:3000`

### Frontend Setup

1. **Open the frontend folder in a web server:**

Option 1 - Using Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Option 2 - Using Node.js (http-server):
```bash
npm install -g http-server
http-server frontend
```

Option 3 - Using VS Code Live Server extension
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

2. **Access the application:**
Open your browser and go to `http://localhost:8000` (or the port shown)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/search` - Search jobs (query params: search, location, type)
- `GET /api/jobs/:id` - Get job details
- `GET /api/jobs/user/my-jobs` - Get user's posted jobs
- `POST /api/jobs` - Post new job
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update job seeker profile
- `PUT /api/users/company` - Update employer profile

### Applications
- `POST /api/applications` - Apply for a job
- `GET /api/applications/my-applications` - Get user's applications
- `GET /api/applications/all-applicants` - Get all applicants (employer)
- `PUT /api/applications/:id` - Update application status
- `GET /api/applications/:id` - Get application details

## Usage Guide

### For Job Seekers

1. **Register:**
   - Click "Sign Up" on landing page
   - Select "I'm Looking for a Job"
   - Fill in your details (name, email, professional title, skills)
   - Click "Create Account"

2. **Browse Jobs:**
   - Click "Browse Jobs" or go to job listings page
   - Use search and filters to find jobs
   - Click a job card to see details

3. **Apply:**
   - Click "Apply Now" on job details
   - Your application is submitted
   - Track status in "My Applications" on dashboard

4. **Manage Profile:**
   - Go to dashboard
   - Click "Edit Profile" to update your title and skills

### For Employers

1. **Register:**
   - Click "Sign Up" on landing page
   - Select "I'm Hiring"
   - Fill in company details (name, industry, website)
   - Click "Create Account"

2. **Post a Job:**
   - Go to dashboard → "Post New Job"
   - Fill in job details (title, location, salary, description, etc.)
   - Click "Post Job"

3. **Manage Applications:**
   - Go to dashboard → "Applications"
   - View all applicants for your jobs
   - Accept or reject applications

4. **Manage Jobs:**
   - Go to dashboard → "Posted Jobs"
   - View all your job listings
   - See number of applicants
   - Delete jobs when no longer needed

## Sample Credentials (After Creating Accounts)

You need to create your own accounts, but here's an example of user data structure:

**Job Seeker Account:**
- Email: john@example.com
- Password: securepass123
- Title: Software Developer
- Skills: JavaScript, React, Node.js

**Employer Account:**
- Email: employer@techcorp.com
- Password: company123
- Company: TechCorp
- Industry: Technology
- Website: https://techcorp.com

## Key Features to Note

🔐 **Security:**
- Password hashing with bcryptjs
- JWT token authentication
- Protected API endpoints

💾 **Data Storage:**
- JSON file-based storage for simplicity
- Can be easily upgraded to MongoDB, PostgreSQL, MySQL

🎨 **UI/UX:**
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Intuitive navigation
- Clean, modern interface

📱 **Mobile Friendly:**
- Responsive CSS layout
- Touch-friendly buttons
- Optimized for all screen sizes

## Future Enhancements

- Database migration (MongoDB/PostgreSQL)
- Email notifications
- Advanced search filters
- Messaging system between job seekers and employers
- Job seeker ratings and reviews
- Resume upload and parsing
- Social media integration
- Payment integration for premium features
- Admin panel
- Analytics dashboard

## Troubleshooting

**Backend won't start:**
- Ensure Node.js is installed: `node --version`
- Check port 3000 is not in use
- Install dependencies: `npm install`

**Frontend won't load:**
- Start a local web server (see Frontend Setup)
- Check browser console for errors (F12)
- Clear browser cache

**API calls failing:**
- Ensure backend is running on port 3000
- Check network tab in browser Dev Tools
- Verify CORS is properly configured

**Login issues:**
- Make sure you registered an account first
- Check email and password are correct
- Select correct user type (Job Seeker or Employer)

## File Descriptions

### Frontend Files

- `index.html` - Landing page with features and CTA
- `login.html` - Login form for existing users
- `register.html` - Registration form with role selection
- `job-listings.html` - Main job search and browse page
- `jobseeker-dashboard.html` - Dashboard for job seekers (profile, applications)
- `employer-dashboard.html` - Dashboard for employers (jobs, applicants)
- `post-job.html` - Form to post new job listings
- `style.css` - Global styles and responsive design
- `dashboard.css` - Dashboard-specific styles
- `auth.js` - Authentication logic (register, login, logout)
- `jobs.js` - Job listing and application logic
- `dashboard.js` - Dashboard functionality

### Backend Files

- `server.js` - Main Express server file
- `auth.js` - Authentication routes and JWT handling
- `users.js` - User profile management
- `jobs.js` - Job CRUD operations
- `applications.js` - Job application management
- `users.json` - Stores user accounts
- `jobs.json` - Stores job listings
- `applications.json` - Stores applications

## License

MIT License - Feel free to use this project for personal and commercial purposes.

## Support

For issues or questions, please check the code comments or create an issue.

---

**Happy Jobhunting! 🎯**
