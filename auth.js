// routes/auth.js - Authentication routes
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const JWT_SECRET = 'your-secret-key-change-in-production';
const USERS_FILE = path.join(__dirname, '../data/users.json');

// Helper functions
function readUsers() {
    if (!fs.existsSync(USERS_FILE)) {
        fs.writeFileSync(USERS_FILE, JSON.stringify([]));
    }
    return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
}

function writeUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Register route
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, userType, title, skills, company, industry, website } = req.body;

        const users = readUsers();

        // Check if user exists
        if (users.find(u => u.email === email)) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: Date.now(),
            name,
            email,
            password: hashedPassword,
            userType,
            title: title || '',
            skills: skills || '',
            company: company || '',
            industry: industry || '',
            website: website || '',
            createdAt: new Date()
        };

        users.push(newUser);
        writeUsers(users);

        // Create JWT token
        const token = jwt.sign(
            { id: newUser.id, email: newUser.email, userType: newUser.userType },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            userType: newUser.userType,
            userId: newUser.id,
            name: newUser.name
        });
    } catch (error) {
        res.status(500).json({ message: 'Registration failed', error: error.message });
    }
});

// Login route
router.post('/login', async (req, res) => {
    try {
        const { email, password, userType } = req.body;

        const users = readUsers();
        const user = users.find(u => u.email === email && u.userType === userType);

        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, userType: user.userType },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login successful',
            token,
            userType: user.userType,
            userId: user.id,
            name: user.name
        });
    } catch (error) {
        res.status(500).json({ message: 'Login failed', error: error.message });
    }
});

// Middleware to verify JWT
function verifyToken(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }
        req.userId = decoded.id;
        req.userType = decoded.userType;
        next();
    });
}

module.exports = router;
module.exports.verifyToken = verifyToken;
module.exports.USERS_FILE = USERS_FILE;
module.exports.JWT_SECRET = JWT_SECRET;
module.exports.readUsers = readUsers;
module.exports.writeUsers = writeUsers;
