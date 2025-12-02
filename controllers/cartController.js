const Cart = require("../models/Cart");
const Product = require("../models/Product");

// ===== GET USER CART =====
exports.getUserCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.userId }).populate(
      "items.product",
      "name price image"
    );

    if (!cart) return res.json({ items: [] });

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== ADD ITEM TO CART =====
exports.addToCart = async (req, res) => {
  try {
    const { productId, size, qty } = req.body;

    // Check product exists
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ user: req.userId });

    if (!cart) {
      // Create new cart
      cart = await Cart.create({
        user: req.userId,
        items: [{ product: productId, size, qty }],
      });
    } else {
      // Check if item already in cart
      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId && item.size === size
      );

      if (itemIndex > -1) {
        // Update quantity
        cart.items[itemIndex].qty += qty;
      } else {
        cart.items.push({ product: productId, size, qty });
      }
      await cart.save();
    }

    const updatedCart = await Cart.findById(cart._id).populate(
      "items.product",
      "name price image"
    );

    res.json(updatedCart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== UPDATE ITEM QUANTITY =====
exports.updateCartItem = async (req, res) => {
  try {
    const { itemId, qty } = req.body;

    const cart = await Cart.findOne({ user: req.userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const itemIndex = cart.items.findIndex(
      (item) => item._id.toString() === itemId
    );

    if (itemIndex === -1)
      return res.status(404).json({ message: "Item not found in cart" });

    cart.items[itemIndex].qty = qty;
    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate(
      "items.product",
      "name price image"
    );

    res.json(updatedCart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== REMOVE ITEM FROM CART =====
exports.removeCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate(
      "items.product",
      "name price image"
    );

    res.json(updatedCart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
