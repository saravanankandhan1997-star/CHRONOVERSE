
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const blogRoutes = require("./routes/blogRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
connectDB();

// API routes
app.use("/api/blogs", blogRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("CHRONOVERSE API is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`CHRONOVERSE server running on port ${PORT}`);
});
