// Dashboard.js - Handle dashboard functionality
const API_URL = 'http://localhost:3000/api';

// Load user profile
async function loadUserProfile() {
    try {
        const token = localStorage.getItem('token');
        const userType = localStorage.getItem('userType');

        const response = await fetch(`${API_URL}/users/profile`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const user = await response.json();

        // Update welcome message
        const userName = document.getElementById('userName');
        const companyName = document.getElementById('companyName');
        
        if (userName) userName.textContent = `Welcome, ${user.name}!`;
        if (companyName) companyName.textContent = `Welcome, ${user.name}!`;

        if (userType === 'jobseeker') {
            loadJobseekerProfile(user);
        } else {
            loadEmployerProfile(user);
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

// Load job seeker profile details
function loadJobseekerProfile(user) {
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileTitle').textContent = user.title || 'Professional Title';
    document.getElementById('profileEmail').textContent = user.email;
    document.getElementById('profileSkills').textContent = user.skills || 'No skills added';
}

// Load employer profile details
function loadEmployerProfile(user) {
    document.getElementById('companyTitle').textContent = user.company || user.name;
    document.getElementById('companyIndustry').textContent = user.industry || 'Industry';
    document.getElementById('companyEmail').textContent = user.email;
    document.getElementById('companyWebsite').textContent = user.website || 'Not provided';
}

// Load applications for job seeker
async function loadApplications() {
    const applicationsList = document.getElementById('applicationsList');
    if (!applicationsList) return;

    applicationsList.innerHTML = '<p class="loading">📋 Loading applications...</p>';

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/applications/my-applications`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const applications = await response.json();

        if (applications.length === 0) {
            applicationsList.innerHTML = '<p class="loading">You haven\'t applied to any jobs yet.</p>';
            return;
        }

        applicationsList.innerHTML = applications.map(app => `
            <div class="application-card">
                <div class="app-header">
                    <div>
                        <h3>${app.jobTitle}</h3>
                        <p style="color: var(--gray-color);">${app.companyName}</p>
                    </div>
                    <span class="app-status status-${app.status.toLowerCase()}">${app.status}</span>
                </div>
                <div class="app-info">
                    <div>
                        <strong>Applied on</strong>
                        <p>${new Date(app.appliedDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                        <strong>Position</strong>
                        <p>${app.jobType}</p>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading applications:', error);
        applicationsList.innerHTML = '<p class="loading">Failed to load applications</p>';
    }
}

// Load saved jobs for job seeker
async function loadSavedJobs() {
    const savedJobsList = document.getElementById('savedJobsList');
    if (!savedJobsList) return;

    savedJobsList.innerHTML = '<p class="loading">⭐ Loading saved jobs...</p>';

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/jobs/saved/all`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const jobs = await response.json();

        if (jobs.length === 0) {
            savedJobsList.innerHTML = '<p class="loading">No saved jobs yet.</p>';
            return;
        }

        savedJobsList.innerHTML = jobs.map(job => `
            <div class="job-card">
                <div class="job-header">
                    <h3>${job.title}</h3>
                    <p class="job-company">${job.companyName}</p>
                </div>
                <div class="job-meta">
                    <span>📍 ${job.location}</span>
                    <span>💼 ${job.jobType}</span>
                </div>
                <p class="job-description">${job.description.substring(0, 100)}...</p>
                <div class="job-footer">
                    <span class="salary">$${job.salary}</span>
                    <button class="btn btn-small btn-view" onclick="applyForJob(${job.id})">Apply Now</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading saved jobs:', error);
    }
}

// Load posted jobs for employer
async function loadPostedJobs() {
    const jobsList = document.getElementById('jobsList');
    if (!jobsList) return;

    jobsList.innerHTML = '<p class="loading">💼 Loading jobs...</p>';

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/jobs/user/my-jobs`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const jobs = await response.json();

        // Update stats
        document.getElementById('activeJobsCount').textContent = jobs.length;

        if (jobs.length === 0) {
            jobsList.innerHTML = '<p class="loading">You haven\'t posted any jobs yet. <a href="post-job.html">Post a job now</a></p>';
            return;
        }

        let totalApplications = 0;
        jobsList.innerHTML = jobs.map(job => {
            totalApplications += job.applicants || 0;
            return `
                <div class="job-card">
                    <div class="job-header">
                        <h3>${job.title}</h3>
                        <p class="job-company">${job.location}</p>
                    </div>
                    <div class="job-meta">
                        <span>💼 ${job.jobType}</span>
                        <span>👥 ${job.applicants || 0} applicants</span>
                        <span>📅 ${new Date(job.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div class="job-footer" style="margin-top: 1rem;">
                        <button class="btn btn-small btn-view" onclick="viewJobApplicants(${job.id})">View Applicants</button>
                        <button class="btn btn-small btn-delete" onclick="deleteJob(${job.id})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');

        document.getElementById('totalApplicationsCount').textContent = totalApplications;
    } catch (error) {
        console.error('Error loading jobs:', error);
    }
}

// Load applicants for employer
async function loadApplicants() {
    const applicantsList = document.getElementById('applicantsList');
    if (!applicantsList) return;

    applicantsList.innerHTML = '<p class="loading">👥 Loading applications...</p>';

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/applications/all-applicants`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const applicants = await response.json();

        if (applicants.length === 0) {
            applicantsList.innerHTML = '<p class="loading">No applications yet.</p>';
            return;
        }

        applicantsList.innerHTML = applicants.map(app => `
            <div class="applicant-card">
                <div class="app-header">
                    <div>
                        <h3>${app.jobTitle}</h3>
                        <p style="color: var(--gray-color);">${app.applicantName}</p>
                    </div>
                    <span class="app-status status-${app.status.toLowerCase()}">${app.status}</span>
                </div>
                <div class="app-info">
                    <div>
                        <strong>Email</strong>
                        <p>${app.applicantEmail}</p>
                    </div>
                    <div>
                        <strong>Applied on</strong>
                        <p>${new Date(app.appliedDate).toLocaleDateString()}</p>
                    </div>
                </div>
                <div class="app-actions">
                    <button class="btn btn-small btn-approve" onclick="updateApplicationStatus(${app.id}, 'accepted')">Accept</button>
                    <button class="btn btn-small btn-reject" onclick="updateApplicationStatus(${app.id}, 'rejected')">Reject</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading applicants:', error);
    }
}

// Update application status
async function updateApplicationStatus(appId, status) {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/applications/${appId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status })
        });

        if (response.ok) {
            alert(`Application ${status}`);
            loadApplicants();
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// Delete job
async function deleteJob(jobId) {
    if (!confirm('Are you sure you want to delete this job?')) return;

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/jobs/${jobId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            alert('Job deleted successfully');
            loadPostedJobs();
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// Edit profile modals
const profileModal = document.getElementById('profileModal');
const companyModal = document.getElementById('companyModal');
const profileForm = document.getElementById('profileForm');
const companyForm = document.getElementById('companyForm');

function editProfile() {
    const title = document.getElementById('profileTitle').textContent;
    const skills = document.getElementById('profileSkills').textContent;
    
    document.getElementById('editTitle').value = title;
    document.getElementById('editSkills').value = skills;
    
    profileModal.style.display = 'block';
}

function editCompany() {
    const company = document.getElementById('companyTitle').textContent;
    const industry = document.getElementById('companyIndustry').textContent;
    const website = document.getElementById('companyWebsite').textContent;
    
    document.getElementById('editCompanyName').value = company;
    document.getElementById('editIndustry').value = industry;
    document.getElementById('editWebsite').value = website;
    
    companyModal.style.display = 'block';
}

// Close modals
document.querySelectorAll('.close').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.closest('.modal').style.display = 'none';
    });
});

window.addEventListener('click', (e) => {
    if (e.target === profileModal) profileModal.style.display = 'none';
    if (e.target === companyModal) companyModal.style.display = 'none';
});

// Save profile changes
if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/users/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: document.getElementById('editTitle').value,
                    skills: document.getElementById('editSkills').value
                })
            });

            if (response.ok) {
                alert('Profile updated successfully');
                profileModal.style.display = 'none';
                loadUserProfile();
            }
        } catch (error) {
            console.error('Error:', error);
        }
    });
}

// Save company changes
if (companyForm) {
    companyForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/users/company`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    company: document.getElementById('editCompanyName').value,
                    industry: document.getElementById('editIndustry').value,
                    website: document.getElementById('editWebsite').value
                })
            });

            if (response.ok) {
                alert('Company profile updated successfully');
                companyModal.style.display = 'none';
                loadUserProfile();
            }
        } catch (error) {
            console.error('Error:', error);
        }
    });
}

// Sidebar menu navigation
document.querySelectorAll('.sidebar-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('href');
        
        document.querySelectorAll('.dashboard-section').forEach(section => {
            section.style.display = 'none';
        });
        
        document.querySelectorAll('.sidebar-menu a').forEach(l => {
            l.classList.remove('menu-active');
        });
        
        const section = document.querySelector(target);
        if (section) {
            section.style.display = 'block';
            link.classList.add('menu-active');
            
            // Load relevant data
            if (target === '#applications') loadApplications();
            if (target === '#saved-jobs') loadSavedJobs();
            if (target === '#jobs') loadPostedJobs();
            if (target === '#applicants') loadApplicants();
        }
    });
});

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', () => {
    loadUserProfile();
});
