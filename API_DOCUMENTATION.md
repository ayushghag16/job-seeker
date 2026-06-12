# 🔌 JobHub API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All endpoints (except register/login) require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register New User
```
POST /auth/register
Content-Type: application/json

REQUEST BODY:
{
  "name": "John Developer",
  "email": "john@example.com",
  "password": "securepass123",
  "userType": "jobseeker",  // "jobseeker" or "employer"
  
  // For Job Seeker:
  "title": "Software Engineer",
  "skills": "JavaScript, React, Node.js",
  
  // For Employer:
  "company": "TechCorp Inc",
  "industry": "Technology",
  "website": "https://techcorp.com"
}

RESPONSE (201):
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userType": "jobseeker",
  "userId": 1234567890,
  "name": "John Developer"
}
```

### Login
```
POST /auth/login
Content-Type: application/json

REQUEST BODY:
{
  "email": "john@example.com",
  "password": "securepass123",
  "userType": "jobseeker"  // "jobseeker" or "employer"
}

RESPONSE (200):
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userType": "jobseeker",
  "userId": 1234567890,
  "name": "John Developer"
}

ERROR (401):
{
  "message": "Invalid email or password"
}
```

---

## 👤 User Profile Endpoints

### Get Current User Profile
```
GET /users/profile
Headers: Authorization: Bearer <token>

RESPONSE (200):
{
  "id": 1234567890,
  "name": "John Developer",
  "email": "john@example.com",
  "userType": "jobseeker",
  "title": "Software Engineer",
  "skills": "JavaScript, React, Node.js",
  "createdAt": "2024-02-26T10:00:00.000Z"
}
```

### Update Job Seeker Profile
```
PUT /users/profile
Headers: Authorization: Bearer <token>
Content-Type: application/json

REQUEST BODY:
{
  "title": "Senior Software Engineer",
  "skills": "JavaScript, React, Node.js, Python, Docker"
}

RESPONSE (200):
{
  "message": "Profile updated successfully"
}
```

### Update Employer Profile
```
PUT /users/company
Headers: Authorization: Bearer <token>
Content-Type: application/json

REQUEST BODY:
{
  "company": "TechCorp Inc",
  "industry": "Technology",
  "website": "https://techcorp.com"
}

RESPONSE (200):
{
  "message": "Company profile updated successfully"
}
```

---

## 💼 Job Endpoints

### Get All Jobs
```
GET /jobs
Headers: Authorization: Bearer <token>

QUERY PARAMETERS: None

RESPONSE (200):
[
  {
    "id": 9876543210,
    "employerId": 1111111111,
    "title": "Senior React Developer",
    "jobType": "Full-time",
    "location": "San Francisco, CA",
    "remote": "true",
    "salary": "$120,000 - $150,000",
    "experience": "Senior",
    "description": "We are looking for a Senior React Developer...",
    "requirements": "React, TypeScript, Node.js, PostgreSQL",
    "benefits": "Health insurance, 401(k), remote work",
    "createdAt": "2024-02-26T10:00:00.000Z",
    "applicants": 5,
    "companyName": "TechCorp Inc"
  },
  ...
]
```

### Search Jobs
```
GET /jobs/search
Headers: Authorization: Bearer <token>

QUERY PARAMETERS:
  search: "React"           // Job title or skills
  location: "San Francisco" // City/region
  type: "Full-time"         // Job type

Example: /jobs/search?search=React&location=San Francisco&type=Full-time

RESPONSE (200):
[
  { job objects matching criteria }
]
```

### Get Job Details
```
GET /jobs/:id
Headers: Authorization: Bearer <token>

PATH PARAMETERS:
  id: 9876543210  // Job ID

RESPONSE (200):
{
  "id": 9876543210,
  "employerId": 1111111111,
  "title": "Senior React Developer",
  "jobType": "Full-time",
  "location": "San Francisco, CA",
  "remote": "true",
  "salary": "$120,000 - $150,000",
  "experience": "Senior",
  "description": "Full job description...",
  "requirements": "React, TypeScript, Node.js, PostgreSQL",
  "benefits": "Health insurance, 401(k), remote work",
  "createdAt": "2024-02-26T10:00:00.000Z",
  "applicants": 5,
  "companyName": "TechCorp Inc"
}

ERROR (404):
{
  "message": "Job not found"
}
```

### Get My Posted Jobs (Employer Only)
```
GET /jobs/user/my-jobs
Headers: Authorization: Bearer <token>

RESPONSE (200):
[
  { job objects posted by current user }
]
```

### Post New Job (Employer Only)
```
POST /jobs
Headers: Authorization: Bearer <token>
Content-Type: application/json

REQUEST BODY:
{
  "title": "Senior React Developer",
  "jobType": "Full-time",
  "location": "San Francisco, CA",
  "remote": "true",
  "salary": "$120,000 - $150,000",
  "experience": "Senior",
  "description": "We are looking for a Senior React Developer...",
  "requirements": "React, TypeScript, Node.js, PostgreSQL",
  "benefits": "Health insurance, 401(k), remote work"
}

RESPONSE (201):
{
  "message": "Job posted successfully",
  "job": { job object }
}

ERROR (400):
{
  "message": "Missing required fields"
}
```

### Update Job (Employer Only)
```
PUT /jobs/:id
Headers: Authorization: Bearer <token>
Content-Type: application/json

PATH PARAMETERS:
  id: 9876543210

REQUEST BODY:
{
  "title": "Senior React Developer",
  "salary": "$130,000 - $160,000",
  "description": "Updated description..."
}

RESPONSE (200):
{
  "message": "Job updated successfully"
}
```

### Delete Job (Employer Only)
```
DELETE /jobs/:id
Headers: Authorization: Bearer <token>

PATH PARAMETERS:
  id: 9876543210

RESPONSE (200):
{
  "message": "Job deleted successfully"
}

ERROR (404):
{
  "message": "Job not found or unauthorized"
}
```

### Get Saved Jobs
```
GET /jobs/saved/all
Headers: Authorization: Bearer <token>

RESPONSE (200):
[
  { saved job objects }
]
```

---

## 📝 Application Endpoints

### Submit Job Application (Job Seeker Only)
```
POST /applications
Headers: Authorization: Bearer <token>
Content-Type: application/json

REQUEST BODY:
{
  "jobId": 9876543210
}

RESPONSE (201):
{
  "message": "Application submitted successfully"
}

ERROR (400):
{
  "message": "You have already applied for this job"
}
```

### Get My Applications (Job Seeker Only)
```
GET /applications/my-applications
Headers: Authorization: Bearer <token>

RESPONSE (200):
[
  {
    "id": 5566778899,
    "jobId": 9876543210,
    "jobTitle": "Senior React Developer",
    "jobType": "Full-time",
    "applicantId": 1234567890,
    "applicantName": "John Developer",
    "applicantEmail": "john@example.com",
    "applicantTitle": "Software Engineer",
    "applicantSkills": "JavaScript, React, Node.js",
    "employerId": 1111111111,
    "status": "Applied",
    "appliedDate": "2024-02-26T12:00:00.000Z",
    "companyName": "TechCorp Inc"
  },
  ...
]
```

### Get All Applicants (Employer Only)
```
GET /applications/all-applicants
Headers: Authorization: Bearer <token>

RESPONSE (200):
[
  {
    "id": 5566778899,
    "jobId": 9876543210,
    "jobTitle": "Senior React Developer",
    "jobType": "Full-time",
    "applicantId": 1234567890,
    "applicantName": "John Developer",
    "applicantEmail": "john@example.com",
    "applicantTitle": "Software Engineer",
    "applicantSkills": "JavaScript, React, Node.js",
    "employerId": 1111111111,
    "status": "Applied",
    "appliedDate": "2024-02-26T12:00:00.000Z",
    "companyName": "TechCorp Inc"
  },
  ...
]
```

### Get Application Details
```
GET /applications/:id
Headers: Authorization: Bearer <token>

PATH PARAMETERS:
  id: 5566778899

RESPONSE (200):
{
  "id": 5566778899,
  "jobId": 9876543210,
  "jobTitle": "Senior React Developer",
  "jobType": "Full-time",
  "applicantId": 1234567890,
  "applicantName": "John Developer",
  "applicantEmail": "john@example.com",
  "applicantTitle": "Software Engineer",
  "applicantSkills": "JavaScript, React, Node.js",
  "employerId": 1111111111,
  "status": "Applied",
  "appliedDate": "2024-02-26T12:00:00.000Z",
  "companyName": "TechCorp Inc"
}
```

### Update Application Status (Employer Only)
```
PUT /applications/:id
Headers: Authorization: Bearer <token>
Content-Type: application/json

PATH PARAMETERS:
  id: 5566778899

REQUEST BODY:
{
  "status": "accepted"  // "accepted" or "rejected"
}

RESPONSE (200):
{
  "message": "Application status updated"
}

VALID STATUS VALUES:
- "Applied" - Initial submission
- "reviewed" - Employer has reviewed
- "accepted" - Application accepted
- "rejected" - Application rejected
```

---

## 📊 Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid data |
| 401 | Unauthorized - No/invalid token |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Backend issue |

## 🔑 Required Headers

All requests except register/login require:
```
Authorization: Bearer <your_jwt_token>
```

Content-Type header for POST/PUT:
```
Content-Type: application/json
```

## 📌 Important Notes

1. **Job Seeker IDs** and **Employer IDs** are different - same email can't register as both types
2. **JWT Tokens** expire after 7 days
3. **Jobs can only be managed** by their creator
4. **Applications can only be updated** by the employer
5. **Passwords are hashed** and never transmitted

## 🧪 Testing the API

### Using curl

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "userType": "jobseeker",
    "title": "Developer",
    "skills": "JavaScript"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "userType": "jobseeker"
  }'

# Get jobs (replace TOKEN with actual token)
curl -X GET http://localhost:3000/api/jobs \
  -H "Authorization: Bearer TOKEN"
```

### Using Postman

1. Create New Collection "JobHub"
2. Create requests for each endpoint
3. Set Authorization header in each request
4. Save responses for reference

## 💡 Examples

### Complete Job Seeker Workflow

1. **Register**
   ```
   POST /auth/register (jobseeker data)
   → Get token
   ```

2. **Get Jobs**
   ```
   GET /jobs (with token)
   → See all available jobs
   ```

3. **Apply for Job**
   ```
   POST /applications (jobId)
   → Confirm application submitted
   ```

4. **Check Status**
   ```
   GET /applications/my-applications (with token)
   → See application status
   ```

### Complete Employer Workflow

1. **Register**
   ```
   POST /auth/register (employer data)
   → Get token
   ```

2. **Post Job**
   ```
   POST /jobs (job details)
   → Job published
   ```

3. **View Applicants**
   ```
   GET /applications/all-applicants (with token)
   → See all candidates
   ```

4. **Manage Applications**
   ```
   PUT /applications/:id (status: "accepted")
   → Accept candidate
   ```

---

For more information, see README.md and SETUP.md
