require('dotenv').config(); // Loads environment variables instantly before anything else runs
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware Engine
app.use(cors()); // Settles CORS handling errors for frontend requests 
app.use(express.json()); // Parses incoming raw JSON body strings into manageable JS objects

// Mounting Routers
app.use('/auth', authRoutes);
app.use('/api', studentRoutes);

// Database connection block
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected successfully to local instance"))
    .catch((err) => console.error("Database connection failure: ", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server actively running on port ${PORT}`));