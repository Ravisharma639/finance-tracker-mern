const Transaction = require("../models/transaction.model");

// ====== CREATE TRANSACTION ======
exports.createTransaction = async (req, res) => {
  try {
    const userId = req.userId; // from auth middleware
    const { amount, type, category, date, description } = req.body;

    if (!amount || !type || !category) {
      return res
        .status(400)
        .json({ message: "Amount, type and category are required" });
    }

    const transaction = await Transaction.create({
      user: userId,
      amount,
      type,
      category,
      date: date ? new Date(date) : new Date(),
      description,
    });

    res.status(201).json({
      message: "Transaction created successfully",
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ====== GET ALL USER TRANSACTIONS (WITH FILTERS) ======
exports.getTransactions = async (req, res) => {
  try {
    const userId = req.userId;
    const { type, category, from, to } = req.query;

    const query = { user: userId };

    if (type) query.type = type;
    if (category) query.category = category;

    if (from || to) {
      query.date = {};
      if (from) query.date.$gte = new Date(from);
      if (to) query.date.$lte = new Date(to);
    }

    const transactions = await Transaction.find(query).sort({ date: -1 });

    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ====== UPDATE TRANSACTION ======
exports.updateTransaction = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;
    const { amount, type, category, date, description } = req.body;

    const transaction = await Transaction.findOne({ _id: id, user: userId });
    if (!transaction)
      return res.status(404).json({ message: "Transaction not found" });

    if (amount !== undefined) transaction.amount = amount;
    if (type) transaction.type = type;
    if (category) transaction.category = category;
    if (date) transaction.date = new Date(date);
    if (description !== undefined) transaction.description = description;

    await transaction.save();

    res.json({
      message: "Transaction updated successfully",
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ====== DELETE TRANSACTION ======
exports.deleteTransaction = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    const transaction = await Transaction.findOneAndDelete({
      _id: id,
      user: userId,
    });

    if (!transaction)
      return res.status(404).json({ message: "Transaction not found" });

    res.json({ message: "Transaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ====== SUMMARY FOR DASHBOARD / CHARTS ======
exports.getSummary = async (req, res) => {
  try {
    const userId = req.userId;

    const transactions = await Transaction.find({ user: userId });

    let totalIncome = 0;
    let totalExpense = 0;
    const byCategory = {};
    const byMonth = {}; // e.g. "2025-11": { income: X, expense: Y }

    for (const t of transactions) {
      const isIncome = t.type === "income";
      const amt = t.amount || 0;

      if (isIncome) totalIncome += amt;
      else totalExpense += amt;

      // Category summary
      if (!byCategory[t.category]) {
        byCategory[t.category] = { income: 0, expense: 0 };
      }
      if (isIncome) byCategory[t.category].income += amt;
      else byCategory[t.category].expense += amt;

      // Month summary
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

      if (!byMonth[key]) {
        byMonth[key] = { income: 0, expense: 0 };
      }
      if (isIncome) byMonth[key].income += amt;
      else byMonth[key].expense += amt;
    }

    const balance = totalIncome - totalExpense;

    res.json({
      totalIncome,
      totalExpense,
      balance,
      byCategory,
      byMonth,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
