const express = require("express");
const { getAllUsers } = require("../controllers/userController");
const { authenticateToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

// GET /users - Get all users (Admin only)
router.get("/", authenticateToken, isAdmin, getAllUsers);

module.exports = router;
