import express from "express";

import { adminOnly } from "../Middleware/authMiddleware.js";
import upload from "../Middleware/multer.js";
import {
  addMenuItem,
  deleteMenuItem,
  getAllMenuItems,
  updateMenuItems,
} from "../Controllers/menuController.js";

const menuRoutes = express.Router();

menuRoutes.post("/add", adminOnly, upload.single("image"), addMenuItem);
menuRoutes.put(
  "/update/:id",
  adminOnly,
  upload.single("image"),
  updateMenuItems,
);
menuRoutes.delete("/delete/:id", adminOnly, deleteMenuItem);
menuRoutes.get("/all", getAllMenuItems);

export default menuRoutes;
