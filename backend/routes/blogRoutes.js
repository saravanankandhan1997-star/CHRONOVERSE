
const express = require("express");
const router = express.Router();

const {
  getBlogs,
  createBlog,
  likeBlog,
} = require("../controllers/blogController");

// Get all blogs
router.get("/", getBlogs);

// Create a blog
router.post("/", createBlog);

// Like a blog
router.patch("/like/:id", likeBlog);

module.exports = router;
