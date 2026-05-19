const mongoose = require('mongoose');

// Why a Schema? It guarantees every user object has these exact fields before hitting the DB.
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"] // Task 3: Built-in validation prevents empty submissions
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true, // Prevents duplicate registrations
        lowercase: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters long"]
    }
}, { timestamps: true }); // Automatically tracks 'createdAt' and 'updatedAt' fields

module.exports = mongoose.model('User', userSchema);