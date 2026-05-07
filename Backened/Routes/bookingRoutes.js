import express from "express";

import { adminOnly, protect } from "../Middleware/authMiddleware.js";
import {
  createBooking,
  getAllBookings,
  getUserBookings,
  updateBookingStatus,
} from "../Controllers/bookingController.js";

const bookingRoutes = express.Router();
bookingRoutes.use(express.json());

bookingRoutes.post("/create", protect, createBooking);
bookingRoutes.get("/my-bookings", protect, getUserBookings);
bookingRoutes.get("/bookings", adminOnly, getAllBookings);
bookingRoutes.put(
  "/update-status/:bookingId",

  adminOnly,
  updateBookingStatus,
);

export default bookingRoutes;
