import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./Config/db.js";
import connectCloudinary from "./Config/cloudinary.js";
import authRoute from "./Routes/authRoutes.js";
import categoryRoutes from "./Routes/categoryRoutes.js";
import menuRoutes from "./Routes/menuRoutes.js";
import cartRoutes from "./Routes/cartRoutes.js";
import orderRoutes from "./Routes/orderRoutes.js";
import bookingRoutes from "./Routes/bookingRoutes.js";

dotenv.config();

const app = express();

// middlewares
app.use(express.json());
app.use(
  cors({
    origin: "https://mern-restaurant-app-iota.vercel.app",
    credentials: true,
  }),
);
app.use(cookieParser());

// database connection
connectDB();
connectCloudinary();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello form server");
});

app.use("/api/auth", authRoute);
app.use("/api/category", categoryRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/booking", bookingRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
