const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        // Get token from headers
        const authHeader = req.header("Authorization");

        // Task 2: Return proper error messages for missing tokens
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Access Denied. No Token Provided" });
        }

        // Extract the raw token string by splitting the space between "Bearer" and the token
        const token = authHeader.split(" ")[1];

        // Verify token against our secret key
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        
        // Attach the verified payload (the user ID) to the request object so subsequent endpoints can read it
        req.user = verified;

        // next() tells Express to move past this gatekeeper to the actual API logic
        next(); 

    } catch (error) {
        // Task 2: Return proper error messages for invalid tokens
        res.status(401).json({ message: "Invalid or expired Token" });
    }
};

module.exports = authMiddleware;