import Menu from "../Models/menuModel.js";
import { v2 as cloudinary } from "cloudinary";

export const addMenuItem = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    if (!name || !description || !price || !category) {
      res
        .status(400)
        .json({ message: "All fields are required", success: false });
    }
    const result = await cloudinary.uploader.upload(req.file.path);
    const newMenuItem = await Menu.create({
      name,
      description,
      price,
      category,
      image: result.secure_url,
    });
    res.status(201).json({ message: "Menu item addedd", success: true });
  } catch (error) {
    return res.json({ message: "Internal server error", success: false });
  }
};

export const getAllMenuItems = async (req, res) => {
  try {
    const menuItems = await Menu.find()
      .populate("category", "name")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, menuItems });
  } catch (err) {
    return res.json({ message: "Internal server error", success: false });
  }
};

export const updateMenuItems = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, available } = req.body;
    const menuItem = await Menu.findById(id);
    if (!menuItem) {
      res.status(401).json({ message: "Menu not found", success: false });
    }
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      menuItem.image = result.secure_url;
    }
    if (name) menuItem.name = name;
    if (name) menuItem.description = description;
    if (name) menuItem.price = price;
    if (name) menuItem.category = category;
    if (available  !== undefined) menuItem.isAvailable = isAvailable;
    await menuItem.save();
    return res.json({ message: "Menu Item updated", success: true, menuItem });
  } catch (err) {
    console.log(err);
    return res.json({ message: "Internal server error", success: false });
  }
};

export const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const menuItem = await Menu.findByIdAndDelete(id);
    return res.json({ message: "Menu Item deleted", success: true });
  } catch (error) {
    return res.json({ message: "Internal server error", success: false });
  }
};
