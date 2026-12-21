const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const connectDB = require('./db');

async function createTeacher() {
    const username = process.argv[2]?.trim().toLowerCase();
    const email = process.argv[3]?.trim().toLowerCase();
    const password = process.env.TEACHER_PASSWORD;

    if (!username || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !password || password.length < 8 || Buffer.byteLength(password) > 72) {
        throw new Error('Supply a username, email and a password between 8 and 72 bytes.');
    }

    await connectDB();

    const hashedPassword = await bcrypt.hash(password, 12);
    await User.create({ username, email, passwordHash: hashedPassword, role: 'teacher' });
    console.log(`Teacher account created: ${username}`);
}

createTeacher()
    .catch(error => {
        console.error(error.code === 11000 ? 'Username or email already exists.' : error.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
