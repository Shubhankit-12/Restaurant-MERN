import express from "express";

import { protect, adminOnly } from "../Middleware/authMiddleware.js";
import upload from "../Middleware/multer.js";
import {
  addCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "../Controllers/categoryController.js";

const categoryRoutes = express.Router();

categoryRoutes.post("/add", adminOnly, upload.single("image"), addCategory);
categoryRoutes.put(
  "/update/:id",
  adminOnly,
  upload.single("image"),
  updateCategory,
);
categoryRoutes.delete("/delete/:id", adminOnly, deleteCategory);

categoryRoutes.get("/get-all", getAllCategories);

export default categoryRoutes;
