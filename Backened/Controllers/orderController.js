import Order from "../Models/orderModel.js";
import Cart from "../Models/cartModel.js";

export const placeOrder = async (req, res) => {
  try {
    const { id } = req.user;
    const { address, paymentMethod } = req.body;
    if (!address) {
      return res
        .status(400)
        .json({ message: "Delivered address is required", success: false });
    }
    const cart = await Cart.findOne({ user: id }).populate("items.menuItems");
    if (!cart || cart.items.length === 0) {
      // ✅ Items → items
      return res.status(400).json({ message: "Your cart is empty" });
    }
    const totalAmount = cart.items.reduce(
      (sum, item) => sum + item.menuItems.price * item.quantity,
      0,
    );
    const newOrder = await Order.create({
      user: id,
      items: cart.items.map((i) => ({
        menuItems: i.menuItems._id,
        quantity: i.quantity,
      })),
      address,
      totalAmount,
      paymentMethod,
    });
    cart.items = [];
    await cart.save();
    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    console.log(error);
    res.json({ message: "Internal server error", success: false });
  }
};

export const getUserOrder = async (req, res) => {
  try {
    const { id } = req.user; // ✅ req.users → req.user
    const orders = await Order.find({ user: id }).sort({ createdAt: -1 });
    res.status(200).json({ orders, success: true }); // ✅ 400 → 200
  } catch (error) {
    console.log(error);
    res.json({ message: "Internal server error", success: false });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user")
      .populate("items.menuItems")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders }); // ✅ wrap it
  } catch (error) {
    console.log(error);
    res.json({ message: "Internal server error", success: false });
  }
};
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    order.status = status;
    await order.save();
    res.json({ message: "Order status updated", success: true });
  } catch (error) {
    console.log(error);
    res.json({ message: "Internal server error", success: false });
  }
};
