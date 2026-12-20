
const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  newTitle: {
    type: String,
    required: true,
    trim: true,
  },
  newContent: {
    type: String,
    required: true,
  },
  authorId: {
    type: String,
    default: "anonymous",
  },
  authorName: {
    type: String,
    default: "Unknown Author",
  },
  date: {
    type: Date,
    default: Date.now,
  },
  likes: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("Blog", blogSchema);
