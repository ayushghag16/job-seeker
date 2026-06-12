// routes/applications.js - Job application routes
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { verifyToken, readUsers } = require('./auth');

const APPLICATIONS_FILE = path.join(__dirname, '../data/applications.json');
const JOBS_FILE = path.join(__dirname, '../data/jobs.json');

// Helper functions
function readApplications() {
    if (!fs.existsSync(APPLICATIONS_FILE)) {
        fs.writeFileSync(APPLICATIONS_FILE, JSON.stringify([]));
    }
    return JSON.parse(fs.readFileSync(APPLICATIONS_FILE, 'utf8'));
}

function writeApplications(applications) {
    fs.writeFileSync(APPLICATIONS_FILE, JSON.stringify(applications, null, 2));
}

function readJobs() {
    if (!fs.existsSync(JOBS_FILE)) {
        fs.writeFileSync(JOBS_FILE, JSON.stringify([]));
    }
    return JSON.parse(fs.readFileSync(JOBS_FILE, 'utf8'));
}

function writeJobs(jobs) {
    fs.writeFileSync(JOBS_FILE, JSON.stringify(jobs, null, 2));
}

// Submit application
router.post('/', verifyToken, (req, res) => {
    try {
        const { jobId } = req.body;

        const applications = readApplications();
        const jobs = readJobs();
        const users = readUsers();
        const user = users.find(u => u.id == req.userId);
        const job = jobs.find(j => j.id == jobId);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Check if already applied
        if (applications.find(app => app.jobId == jobId && app.applicantId == req.userId)) {
            return res.status(400).json({ message: 'You have already applied for this job' });
        }

        const newApplication = {
            id: Date.now(),
            jobId,
            jobTitle: job.title,
            jobType: job.jobType,
            applicantId: req.userId,
            applicantName: user.name,
            applicantEmail: user.email,
            applicantTitle: user.title,
            applicantSkills: user.skills,
            employerId: job.employerId,
            status: 'Applied',
            appliedDate: new Date(),
            companyName: users.find(u => u.id == job.employerId)?.company || 'Company'
        };

        applications.push(newApplication);
        writeApplications(applications);

        // Update job applicant count
        const jobIndex = jobs.findIndex(j => j.id == jobId);
        if (jobIndex !== -1) {
            jobs[jobIndex].applicants = (jobs[jobIndex].applicants || 0) + 1;
            writeJobs(jobs);
        }

        res.status(201).json({ message: 'Application submitted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting application' });
    }
});

// Get user's applications (for job seekers)
router.get('/my-applications', verifyToken, (req, res) => {
    try {
        const applications = readApplications();
        const userApplications = applications.filter(app => app.applicantId == req.userId);
        res.json(userApplications);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching applications' });
    }
});

// Get all applications for employer's jobs
router.get('/all-applicants', verifyToken, (req, res) => {
    try {
        const applications = readApplications();
        const jobs = readJobs();

        // Create employer job map for O(1) lookup instead of O(n)
        const employerJobIds = new Set(
            jobs.filter(j => j.employerId == req.userId).map(j => j.id)
        );

        // Get applications for those jobs
        const employerApplications = applications.filter(app => 
            employerJobIds.has(app.jobId)
        );

        res.json(employerApplications);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching applicants' });
    }
});

// Update application status
router.put('/:id', verifyToken, (req, res) => {
    try {
        const { status } = req.body;
        const applications = readApplications();
        const appIndex = applications.findIndex(app => app.id == req.params.id);

        if (appIndex === -1) {
            return res.status(404).json({ message: 'Application not found' });
        }

        // Verify the user is the employer for this job
        const jobs = readJobs();
        const job = jobs.find(j => j.id == applications[appIndex].jobId);

        if (job.employerId != req.userId) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        applications[appIndex].status = status;
        writeApplications(applications);

        res.json({ message: 'Application status updated' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating application' });
    }
});

// Get application details
router.get('/:id', verifyToken, (req, res) => {
    try {
        const applications = readApplications();
        const app = applications.find(a => a.id == req.params.id);

        if (!app) {
            return res.status(404).json({ message: 'Application not found' });
        }

        res.json(app);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching application' });
    }
});

module.exports = router;
