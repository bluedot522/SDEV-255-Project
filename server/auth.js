const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./models/Users');

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (typeof username !== 'string' || !username.trim() ||
            typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                error: 'A username, valid email, and password of 8–72 bytes are required.'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await User.create({
            username,
            email,
            password: hashedPassword,
            role: 'student'
        });

        res.status(201).json({ message: 'Account created' });
    } catch (error) {
        res.status(error.code === 11000 ? 409 : 400).json({
            error: 'Unable to create account'
        });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (typeof username !== 'string' || typeof password !== 'string') {
            return res.status(400).json({ error: 'Invalid login details' });
        }

        const user = await User.findOne({
            username: username.trim().toLowerCase()
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid username or password' });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ token, role: user.role });
    } catch (error) {
        res.status(500).json({ error: 'Login failed' });
    }
});

module.exports = router;
