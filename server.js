const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const fs = require("fs");

dotenv.config();

const app = express();

// ===== MIDDLEWARES =====
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"], // allow both ports
    credentials: true, // allow cookies / JWT
  })
);


// ===== ROUTES IMPORT =====
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

let orderRoutes;

// ===== OPTIONAL ORDER ROUTES =====
if (fs.existsSync("./routes/orderRoutes.js")) {
  orderRoutes = require("./routes/orderRoutes");
} else {
  console.log("⚠️ orderRoutes not found, using placeholder router");
  orderRoutes = express.Router();
}

// ===== USE ROUTES =====
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

// ===== ROOT ROUTE =====
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// ===== MONGO DB CONNECTION =====
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
