const User = require("../models/User");

// Get all users (Admin only)
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password"); // Exclude password

        res.status(200).json({
            error: false,
            users
        });
    } catch (error) {
        res.status(500).json({
            error: true,
            message: "Internal server error"
        });
    }
};

module.exports = { getAllUsers };
