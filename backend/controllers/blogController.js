
const Blog = require("../models/Blog");

// GET ALL BLOGS
const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ date: -1 });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE BLOG
const createBlog = async (req, res) => {
  try {
    const {
      newTitle,
      newContent,
      authorId,
      authorName,
    } = req.body;

    if (!newTitle || !newContent) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

    const blog = await Blog.create({
      newTitle,
      newContent,
      authorId: authorId || "anonymous",
      authorName: authorName || "Unknown Author",
    });

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LIKE BLOG
const likeBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBlogs,
  createBlog,
  likeBlog,
};
