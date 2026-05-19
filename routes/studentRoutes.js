const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const User = require('../models/User');
const Student = require('../models/Student'); // <-- We need to import the Student model!

// ==========================================
// TASK 2: GET /profile (Protected Route)
// ==========================================
router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.status(200).json({ message: "Authorized access approved", user });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// ==========================================
// TASK 3: POST /students (Enhanced CRUD - Create Student)
// ==========================================
router.post('/students', authMiddleware, async (req, res) => {
    try {
        const { rollNumber, department, semester } = req.body;

        // Validation: Prevent empty submissions for required fields
        if (!rollNumber || !department || !semester) {
            return res.status(400).json({ 
                message: "Validation failed: rollNumber, department, and semester are required fields" 
            });
        }

        // Check if a student with this roll number already exists
        const studentExists = await Student.findOne({ rollNumber });
        if (studentExists) {
            return res.status(400).json({ message: "A student record with this roll number already exists" });
        }

        // Create and save the new student record
        // Note: req.user.id comes straight from your verified JWT token!
        const newStudent = new Student({
            userId: req.user.id, 
            rollNumber,
            department,
            semester
            // gpa is not in your current Student schema, so we don't include it
        });

        await newStudent.save();

        res.status(201).json({ 
            message: "Student record created successfully under your account parameters", 
            data: newStudent 
        });

    } catch (error) {
        // Handle Mongoose/Database errors properly (e.g. semester range validation errors)
        res.status(500).json({ message: "Database error during processing", error: error.message });
    }
});

module.exports = router;