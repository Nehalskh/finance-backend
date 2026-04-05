const Transaction = require("../models/transaction.model");

const createTransaction = async (req, res) => {
  try {
    const { amount, type, category } = req.body;

    if (!amount || !type || !category) {
      return res.status(400).json({
        message: "amount, type, and category are required",
      });
    }

    const transaction = await Transaction.create(req.body);
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTransactions = async (req, res) => {
  const { type, category } = req.query;

  const filter = {};
  if (type) filter.type = type;
  if (category) filter.category = category;

  const transactions = await Transaction.find(filter);
  res.json(transactions);
};

const getSummary = async (req, res) => {
  const transactions = await Transaction.find();

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((t) => {
    if (t.type === "income") totalIncome += t.amount;
    if (t.type === "expense") totalExpense += t.amount;
  });

  res.json({
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
  });
};

const getCategorySummary = async (req, res) => {
  const transactions = await Transaction.find();

  const result = {};

  transactions.forEach((t) => {
    if (!result[t.category]) result[t.category] = 0;
    result[t.category] += t.amount;
  });

  res.json(result);
};

module.exports = {
  createTransaction,
  getTransactions,
  getSummary,
  getCategorySummary,
};
