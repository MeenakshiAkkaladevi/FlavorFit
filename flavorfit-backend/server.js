const express = require("express");
const cors = require("cors");
const db = require("./config/db");   // MySQL connection
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Flavor Fit Backend Running 🚀");
});

// Use environment PORT (Docker friendly)
const PORT = process.env.PORT || 8080;

// VERY IMPORTANT for Docker
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});