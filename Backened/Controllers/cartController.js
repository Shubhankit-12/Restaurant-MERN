import Cart from "../Models/cartModel.js";
import Menu from "../Models/menuModel.js";

export const addToCart = async (req, res) => {
  try {
    const { menuId, quantity } = req.body;
    const { id } = req.user;
    const menuItem = await Menu.findById(menuId);
    if (!menuItem) return res.json({ message: "Menu Item not found" });
    let cart = await Cart.findOne({ user: id });
    if (!cart) {
      cart = new Cart({ user: id, items: [] });
    }
    const existingItem = cart.items.find(
      (item) => item.menuItems.toString() === menuId,
    );
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ menuItems: menuId, quantity });
    }
    await cart.save();
    res.json({ message: "Item added to cart", success: true, cart });
  } catch (err) {
    console.log(err);
    res.json({ message: "Internal server error", success: false });
  }
};

// get user cart
export const getCart = async (req, res) => {
  try {
    const { id } = req.user;
    const cart = await Cart.findOne({ user: id }).populate("items.menuItems");
    if (!cart) {
      return res.json({ success: true, cart: { items: [] } }); // ✅ fixed
    }
    res.status(200).json({ cart, success: true });
  } catch (error) {
    console.log(error);
    res.json({ message: "Internal server error", success: false });
  }
};

// remove from cart
export const removeFromCart = async (req, res) => {
  try {
    const { id } = req.user;
    const { menuId } = req.params;
    const cart = await Cart.findOne({ user: id });
    if (!cart) {
      return res.status(404).json({ message: "cart not found" });
    }
    cart.items = cart.items.filter(
      (item) => item.menuItems.toString() !== menuId,
    );
    await cart.save();
    res
      .status(200)
      .json({ message: "Item removed from cart", success: true, cart });
  } catch (error) {
    console.log(error);
    res.json({ message: "Internal server error", success: false });
  }
};
