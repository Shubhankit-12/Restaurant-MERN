import Category from "../Models/categoryModel.js";

import { v2 as cloudinary } from "cloudinary";

export const addCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !req.file) {
      return res
        .status(400)
        .json({ message: "Name and Image are reqired", success: false });
    }
    const alreadyExist = await Category.findOne({ name });
    if (alreadyExist) {
      return res
        .status(400)
        .json({ message: "Category already exist", success: false });
    }
    const result = await cloudinary.uploader.upload(req.file.path);
    const newCategory = await Category.create({
      name,
      image: result.secure_url,
    });
    res.status(200).json({ message: "Category addedd", success: true });
  } catch (error) {
    console.log("ADD CATEGORY ERROR:", error.message);
    return res.json({ message: "Internal server error", success: false });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.status(200).json({ categories, success: true });
  } catch {
    return res.json({ message: "Internal server error", success: false });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ message: "category not found" });
    }
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      category.image = result.secure_url;
    }
    if (name) category.name = name;
    await category.save();
    return res
      .status(200)
      .json({ message: "category updated successfully", success: true });
  } catch (error) {
    console.log("error", error);
    return res.json({ message: "Internal server error", success: false });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndDelete(id);
    if (!category) {
      return res.status(404).json({ message: "category not found" });
    }
    res.status(200).json({ message: "Category deleted", success: true });
  } catch (error) {
    return res.json({ message: "Internal server error", success: false });
  }
};
