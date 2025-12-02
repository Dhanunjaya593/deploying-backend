const Order = require("../models/Order");
const Cart = require("../models/Cart");

// ===== CREATE NEW ORDER =====
exports.createOrder = async (req, res) => {
  try {
    const { items, totalPrice } = req.body;

    if (!items || items.length === 0)
      return res.status(400).json({ message: "Cart is empty" });

    const order = await Order.create({
      user: req.userId,
      items,
      totalPrice,
    });

    // Optional: clear user's cart after order
    await Cart.findOneAndUpdate({ user: req.userId }, { items: [] });

    res.status(201).json({ message: "Order placed successfully", order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== GET CURRENT USER ORDERS =====
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== GET ALL ORDERS (ADMIN ONLY) =====
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({ orderDate: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== UPDATE ORDER STATUS (ADMIN ONLY) =====
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status; // should be "pending", "shipped", or "delivered"
    await order.save();

    res.json({ message: "Order status updated", order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
