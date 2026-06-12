// routes/jobs.js - Job listing and posting routes
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { verifyToken, readUsers } = require('./auth');

const JOBS_FILE = path.join(__dirname, '../data/jobs.json');

// Helper functions
function readJobs() {
    if (!fs.existsSync(JOBS_FILE)) {
        fs.writeFileSync(JOBS_FILE, JSON.stringify([]));
    }
    return JSON.parse(fs.readFileSync(JOBS_FILE, 'utf8'));
}

function writeJobs(jobs) {
    fs.writeFileSync(JOBS_FILE, JSON.stringify(jobs, null, 2));
}

// Get all jobs
router.get('/', verifyToken, (req, res) => {
    try {
        const jobs = readJobs();
        const users = readUsers();

        const jobsWithCompany = jobs.map(job => {
            const employer = users.find(u => u.id == job.employerId);
            return {
                ...job,
                companyName: employer?.company || employer?.name || 'Company'
            };
        });

        res.json(jobsWithCompany);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching jobs' });
    }
});

// Search jobs
router.get('/search', verifyToken, (req, res) => {
    try {
        const { search, location, type } = req.query;
        let jobs = readJobs();
        const users = readUsers();

        // Filter jobs
        jobs = jobs.filter(job => {
            const matchSearch = !search || 
                job.title.toLowerCase().includes(search.toLowerCase()) ||
                job.requirements.toLowerCase().includes(search.toLowerCase());
            
            const matchLocation = !location || job.location.toLowerCase().includes(location.toLowerCase());
            const matchType = !type || job.jobType === type;

            return matchSearch && matchLocation && matchType;
        });

        const jobsWithCompany = jobs.map(job => {
            const employer = users.find(u => u.id == job.employerId);
            return {
                ...job,
                companyName: employer?.company || employer?.name || 'Company'
            };
        });

        res.json(jobsWithCompany);
    } catch (error) {
        res.status(500).json({ message: 'Error searching jobs' });
    }
});

// Get single job
router.get('/:id', verifyToken, (req, res) => {
    try {
        const jobs = readJobs();
        const users = readUsers();
        const job = jobs.find(j => j.id == req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        const employer = users.find(u => u.id == job.employerId);
        const jobWithCompany = {
            ...job,
            companyName: employer?.company || employer?.name || 'Company'
        };

        res.json(jobWithCompany);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching job' });
    }
});

// Get user's posted jobs
router.get('/user/my-jobs', verifyToken, (req, res) => {
    try {
        const jobs = readJobs();
        const userJobs = jobs.filter(j => j.employerId == req.userId);
        res.json(userJobs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching your jobs' });
    }
});

// Post new job
router.post('/', verifyToken, (req, res) => {
    try {
        const { title, jobType, location, remote, salary, experience, description, requirements, benefits } = req.body;

        if (!title || !description || !requirements) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const jobs = readJobs();
        const newJob = {
            id: Date.now(),
            employerId: req.userId,
            title,
            jobType,
            location,
            remote,
            salary,
            experience,
            description,
            requirements,
            benefits,
            createdAt: new Date(),
            applicants: 0
        };

        jobs.push(newJob);
        writeJobs(jobs);

        res.status(201).json({ message: 'Job posted successfully', job: newJob });
    } catch (error) {
        res.status(500).json({ message: 'Error posting job' });
    }
});

// Update job
router.put('/:id', verifyToken, (req, res) => {
    try {
        const jobs = readJobs();
        const jobIndex = jobs.findIndex(j => j.id == req.params.id && j.employerId == req.userId);

        if (jobIndex === -1) {
            return res.status(404).json({ message: 'Job not found or unauthorized' });
        }

        const updatedJob = { ...jobs[jobIndex], ...req.body, id: jobs[jobIndex].id };
        jobs[jobIndex] = updatedJob;
        writeJobs(jobs);

        res.json({ message: 'Job updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating job' });
    }
});

// Delete job
router.delete('/:id', verifyToken, (req, res) => {
    try {
        const jobs = readJobs();
        const jobIndex = jobs.findIndex(j => j.id == req.params.id && j.employerId == req.userId);

        if (jobIndex === -1) {
            return res.status(404).json({ message: 'Job not found or unauthorized' });
        }

        jobs.splice(jobIndex, 1);
        writeJobs(jobs);

        res.json({ message: 'Job deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting job' });
    }
});

// Get saved jobs
router.get('/saved/all', verifyToken, (req, res) => {
    try {
        const jobs = readJobs();
        const userSavedJobs = jobs.filter(j => j.savedBy && j.savedBy.includes(req.userId));
        res.json(userSavedJobs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching saved jobs' });
    }
});

module.exports = router;
