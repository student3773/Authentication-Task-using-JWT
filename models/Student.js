const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    // LINK TO USER: This links the student profile to their login account
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', 
        required: true
    },
    rollNumber: {
        type: String,
        required: [true, "Roll number is required"],
        unique: true
    },
    department: {
        type: String,
        required: [true, "Department is required"],
        trim: true // Task 3: Cleans up accidental trailing spaces
    },
    semester: {
        type: Number,
        required: [true, "Semester is required"],
        min: [1, "Semester cannot be less than 1"],
        max: [8, "Semester cannot be more than 8"] // Built-in data validation
    }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);