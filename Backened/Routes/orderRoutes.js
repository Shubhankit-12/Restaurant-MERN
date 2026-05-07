import express from "express";
import { adminOnly, protect } from "../Middleware/authMiddleware.js";
import {
  getAllOrders,
  getUserOrder,
  placeOrder,
  updateOrderStatus,
} from "../Controllers/orderController.js";

const orderRoutes = express.Router();

orderRoutes.post("/place", protect, placeOrder);
orderRoutes.get("/my-orders", protect, getUserOrder);
orderRoutes.get("/orders", adminOnly, getAllOrders);
orderRoutes.put("/update-status/:orderId", adminOnly, updateOrderStatus); // ✅ .patch() not .update()

export default orderRoutes;
