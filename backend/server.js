require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));

// Database Connection
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("✅ Connected to MongoDB successfully"))
    .catch((err) => {
        console.error("❌ MongoDB connection error:", err.message);
        process.exit(1);
    });

// Routes
app.get("/", (req, res) => {
    res.json({
        message: "Article Summary API",
        status: "Server is running",
        timestamp: new Date().toISOString()
    });
});

// Import and use route handlers
console.log("📦 Loading routes...");
try {
    const authRoutes = require('./routes/authRoutes');
    console.log("✅ Auth routes loaded");
    const userRoutes = require('./routes/userRoutes');
    console.log("✅ User routes loaded");
    const articleRoutes = require('./routes/articleRoutes');
    console.log("✅ Article routes loaded");

    app.use('/api/auth', authRoutes);
    app.use('/api/users', userRoutes);
    app.use('/api/articles', articleRoutes);
    console.log("✅ All routes registered successfully!");
} catch (error) {
    console.error("❌ Error loading routes:", error.message);
    console.error(error.stack);
}

// Error handling middleware
app.use((err, req, res, next) => {
    console.error("Error:", err.stack);
    res.status(err.status || 500).json({
        error: true,
        message: err.message || "Internal Server Error"
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: true,
        message: "Route not found"
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📍 Server URL: http://localhost:${PORT}`);
});
