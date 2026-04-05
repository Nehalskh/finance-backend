const express = require("express");
require("dotenv").config();
const connectDB = require("./src/config/db");
const mockUser = require("./src/middleware/mockUser");
const authorize = require("./src/middleware/authorize");
const transactionRoutes = require("./src/routes/transaction.routes");

const app = express();

connectDB();

app.use(express.json());
app.use(mockUser);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get("/admin-only", authorize("admin"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

app.use("/", transactionRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
