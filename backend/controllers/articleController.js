const Article = require("../models/Article");

const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Generate summary on demand
const generateSummary = async (req, res) => {
    try {
        const { content } = req.body;

        if (!content) {
            return res.status(400).json({
                error: true,
                message: "Content is required to generate summary"
            });
        }

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `Generate a concise summary (max 2-3 sentences) for the following article content:\n\n${content}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const summary = response.text();

        res.status(200).json({
            error: false,
            summary: summary.trim()
        });

    } catch (error) {
        console.error("Summary Generation Error:", error);
        res.status(500).json({
            error: true,
            message: "Failed to generate summary"
        });
    }
};

// Create a new article
const createArticle = async (req, res) => {
    try {
        const { title, content, summary, tags } = req.body;

        // Validation
        if (!title || !content) {
            return res.status(400).json({
                error: true,
                message: "Title and content are required"
            });
        }

        try {
            // Generate summary using Gemini
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            const prompt = `Generate a concise summary (max 2-3 sentences) for the following article content:\n\n${content}`;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            summary = response.text();

        } catch (genError) {
            console.error("Gemini Generation Error:", genError);
            // Fallback: use first 200 chars if generation fails
            summary = content.substring(0, 200) + "...";
        }

        // Create new article
        const newArticle = new Article({
            title,
            content,
            summary: summary.trim(),
            tags: tags || [],
            createdBy: req.user.userId // From JWT token
        });

        await newArticle.save();

        res.status(201).json({
            error: false,
            message: "Article created successfully with AI summary",
            article: newArticle
        });
    } catch (error) {
        console.error("Create Article Error:", error);
        res.status(500).json({
            error: true,
            message: "Internal server error"
        });
    }
};

// Get all articles
const getAllArticles = async (req, res) => {
    try {
        const articles = await Article.find()
            .populate('createdBy', 'fullName email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            error: false,
            articles
        });
    } catch (error) {
        res.status(500).json({
            error: true,
            message: "Internal server error"
        });
    }
};

// Get single article by ID
const getArticleById = async (req, res) => {
    try {
        const { id } = req.params;

        const article = await Article.findById(id)
            .populate('createdBy', 'fullName email');

        if (!article) {
            return res.status(404).json({
                error: true,
                message: "Article not found"
            });
        }

        res.status(200).json({
            error: false,
            article
        });
    } catch (error) {
        res.status(500).json({
            error: true,
            message: "Internal server error"
        });
    }
};

// Update article (owner or admin)
const updateArticle = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, summary, tags } = req.body;

        // Find article
        const article = await Article.findById(id);

        if (!article) {
            return res.status(404).json({
                error: true,
                message: "Article not found"
            });
        }

        // Check if user is owner or admin
        const isOwner = article.createdBy.toString() === req.user.userId;
        const isAdmin = req.user.role === "admin";

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                error: true,
                message: "You don't have permission to edit this article"
            });
        }

        // Update fields
        if (title) article.title = title;
        if (content) article.content = content;
        if (summary !== undefined) article.summary = summary;
        if (tags) article.tags = tags;

        await article.save();

        res.status(200).json({
            error: false,
            message: "Article updated successfully",
            article
        });
    } catch (error) {
        res.status(500).json({
            error: true,
            message: "Internal server error"
        });
    }
};

// Delete article (admin only)
const deleteArticle = async (req, res) => {
    try {
        const { id } = req.params;

        const article = await Article.findByIdAndDelete(id);

        if (!article) {
            return res.status(404).json({
                error: true,
                message: "Article not found"
            });
        }

        res.status(200).json({
            error: false,
            message: "Article deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            error: true,
            message: "Internal server error"
        });
    }
};

module.exports = {
    createArticle,
    generateSummary,
    getAllArticles,
    getArticleById,
    updateArticle,
    deleteArticle
};
