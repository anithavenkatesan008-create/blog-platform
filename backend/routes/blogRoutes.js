
const express = require("express");
const router = express.Router();

const Blog = require("../models/Blog");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE BLOG
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const blog = await Blog.create({
            title,
            content,
            author: req.user.id
        });

        res.status(201).json({
            message: "Blog created successfully!",
            blog
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ALL BLOGS
router.get("/", async (req, res) => {
    try {
        const blogs = await Blog.find()
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        res.json(blogs);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET SINGLE BLOG
router.get("/:id", async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id)
            .populate("author", "name email");

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.json(blog);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE BLOG
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        if (blog.author.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can only edit your own blogs"
            });
        }

        blog.title = req.body.title || blog.title;
        blog.content = req.body.content || blog.content;

        await blog.save();

        res.json({
            message: "Blog updated successfully!",
            blog
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE BLOG
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        if (blog.author.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can only delete your own blogs"
            });
        }

        await blog.deleteOne();

        res.json({
            message: "Blog deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
