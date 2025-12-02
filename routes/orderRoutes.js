const express = require("express");
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ===== USER ROUTES =====
router.post("/", protect, createOrder);
router.get("/my-orders", protect, getUserOrders);

// ===== ADMIN ROUTES =====
router.get("/", protect, getAllOrders); // for admin, you can add admin check in middleware
router.put("/:orderId", protect, updateOrderStatus); // update status

module.exports = router;
