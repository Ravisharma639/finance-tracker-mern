const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth.routes");
const transactionRoutes = require("./routes/transactions.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);

// Default route
app.get("/", (req, res) => {
  res.json({ message: "Finance Tracker API is running" });
});

module.exports = app;
