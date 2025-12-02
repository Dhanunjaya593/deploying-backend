const express = require("express");
const {
  getUserCart,
  addToCart,
  updateCartItem,
  removeCartItem,
} = require("../controllers/cartController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ===== PROTECTED ROUTES =====
router.get("/", protect, getUserCart);
router.post("/", protect, addToCart);
router.put("/", protect, updateCartItem);
router.delete("/:itemId", protect, removeCartItem);

module.exports = router;
