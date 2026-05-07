import express from "express";
import { protect } from "../Middleware/authMiddleware.js";
import upload from "../Middleware/multer.js";
import {
  addToCart,
  getCart,
  removeFromCart,
} from "../Controllers/cartController.js";

const cartRoutes = express.Router();

cartRoutes.post("/add", protect, addToCart);

cartRoutes.delete("/remove/:menuId", protect, removeFromCart);

cartRoutes.get("/get", protect, getCart);

export default cartRoutes;
