const express = require("express");
const {
    createArticle,
    generateSummary,
    getAllArticles,
    getArticleById,
    updateArticle,
    deleteArticle
} = require("../controllers/articleController");
const { authenticateToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

// POST /articles - Create article (authenticated users)
router.post("/", authenticateToken, createArticle);

// POST /articles/summary - Generate summary (authenticated users)
router.post("/summary", authenticateToken, generateSummary);

// GET /articles - Get all articles (public)
router.get("/", getAllArticles);

// GET /articles/:id - Get single article (public)
router.get("/:id", getArticleById);

// PUT /articles/:id - Edit article (owner or admin)
router.put("/:id", authenticateToken, updateArticle);

// DELETE /articles/:id - Delete article (admin only)
router.delete("/:id", authenticateToken, isAdmin, deleteArticle);

module.exports = router;
