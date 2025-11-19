const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getSummary,
} = require("../controllers/transactions.controller");

// All these routes are protected
router.use(auth);

// Create
router.post("/", createTransaction);

// List with filters
router.get("/", getTransactions);

// Summary for dashboard & charts
router.get("/summary", getSummary);

// Update
router.put("/:id", updateTransaction);

// Delete
router.delete("/:id", deleteTransaction);

module.exports = router;
