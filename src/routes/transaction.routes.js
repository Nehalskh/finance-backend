const express = require("express");
const router = express.Router();
const authorize = require("../middleware/authorize");
const {
  createTransaction,
  getTransactions,
  getSummary,
  getCategorySummary,
} = require("../controllers/transaction.controller");

router.post("/transactions", authorize("admin"), createTransaction);
router.get("/transactions", authorize("admin", "analyst"), getTransactions);
router.get("/summary", getSummary);
router.get("/summary/category", getCategorySummary);

module.exports = router;
