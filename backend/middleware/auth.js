const jwt = require("jsonwebtoken");

// Middleware to authenticate JWT token
const authenticateToken = (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];
        const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

        if (!token) {
            return res.status(401).json({
                error: true,
                message: "Access token required"
            });
        }

        jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
            if (err) {
                return res.status(403).json({
                    error: true,
                    message: "Invalid or expired token"
                });
            }
            req.user = user; // Attach user info to request
            next();
        });
    } catch (error) {
        res.status(500).json({
            error: true,
            message: "Internal server error"
        });
    }
};

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        res.status(403).json({
            error: true,
            message: "Access denied. Admin privileges required"
        });
    }
};

module.exports = { authenticateToken, isAdmin };
