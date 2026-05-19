const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ==========================================
// TASK 1: REGISTER API
// ==========================================
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Task 3 Validation: Check for empty submissions explicitly
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Email already registered" });
        }

        // Hashing the password using bcrypt
        // Why '10'? That's the salt rounds. It determines how many times the hashing algorithm runs. 
        // 10 is the industry sweet spot between speed and un-crackable security.
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Save to MongoDB
        const newUser = new User({
            name,
            email,
            password: hashedPassword // Save the secure hash, never the raw password!
        });

        await newUser.save();
        res.status(201).json({ message: "User registered successfully securely" });

    } catch (error) {
        // Task 3: Proper error handling
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// ==========================================
// TASK 1: LOGIN API
// ==========================================
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please provide email and password" });
        }

        // Look for the user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" }); // Don't explicitly say "User not found" for security reasons
        }

        // Compare entered password with the hashed password in DB
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Generate JWT Token
        // Why pass user._id? This payload travels inside the token, telling the server later exactly WHO owns it.
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' } // Token expires in 1 hour for safety
        );

        res.status(200).json({
            message: "Login successful",
            token: `Bearer ${token}` // Standard formatting prefix
        });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

module.exports = router;