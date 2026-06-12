// routes/users.js - User profile routes
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { verifyToken, readUsers, writeUsers, USERS_FILE } = require('./auth');

// Get user profile
router.get('/profile', verifyToken, (req, res) => {
    try {
        const users = readUsers();
        const user = users.find(u => u.id == req.userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching profile' });
    }
});

// Update job seeker profile
router.put('/profile', verifyToken, (req, res) => {
    try {
        const { title, skills } = req.body;
        const users = readUsers();
        const userIndex = users.findIndex(u => u.id == req.userId);

        if (userIndex === -1) {
            return res.status(404).json({ message: 'User not found' });
        }

        users[userIndex].title = title || users[userIndex].title;
        users[userIndex].skills = skills || users[userIndex].skills;

        writeUsers(users);
        res.json({ message: 'Profile updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating profile' });
    }
});

// Update employer/company profile
router.put('/company', verifyToken, (req, res) => {
    try {
        const { company, industry, website } = req.body;
        const users = readUsers();
        const userIndex = users.findIndex(u => u.id == req.userId);

        if (userIndex === -1) {
            return res.status(404).json({ message: 'User not found' });
        }

        users[userIndex].company = company || users[userIndex].company;
        users[userIndex].industry = industry || users[userIndex].industry;
        users[userIndex].website = website || users[userIndex].website;

        writeUsers(users);
        res.json({ message: 'Company profile updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating company profile' });
    }
});

module.exports = router;
