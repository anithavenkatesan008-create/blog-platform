
const express = require("express");
const router = express.Router();

const Comment = require("../models/Comment");
const Blog = require("../models/Blog");
const authMiddleware = require("../middleware/authMiddleware");

// ADD COMMENT
router.post("/:blogId", authMiddleware, async (req, res) => {
    try {
        const { content } = req.body;

        if (!content || !content.trim()) {
            return res.status(400).json({
                message: "Comment content is required"
            });
        }

        const blog = await Blog.findById(req.params.blogId);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        const comment = await Comment.create({
            content,
            blog: req.params.blogId,
            author: req.user.id
        });

        res.status(201).json({
            message: "Comment added successfully!",
            comment
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET COMMENTS FOR A BLOG
router.get("/:blogId", async (req, res) => {
    try {
        const comments = await Comment.find({
            blog: req.params.blogId
        })
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        res.json(comments);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE OWN COMMENT
router.put("/:commentId", authMiddleware, async (req, res) => {
    try {
        const { content } = req.body;

        if (!content || !content.trim()) {
            return res.status(400).json({
                message: "Comment content is required"
            });
        }

        const comment = await Comment.findById(req.params.commentId);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        if (comment.author.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can only edit your own comments"
            });
        }

        comment.content = content;
        await comment.save();

        res.json({
            message: "Comment updated successfully!",
            comment
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE OWN COMMENT
router.delete("/:commentId", authMiddleware, async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.commentId);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        if (comment.author.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can only delete your own comments"
            });
        }

        await comment.deleteOne();

        res.json({
            message: "Comment deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
