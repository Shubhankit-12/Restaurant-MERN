import express from "express";
import {
  adminLogin,
  getProfile,
  isAuth,
  login,
  logout,
  registerUser,
} from "../Controllers/authController.js";
import { protect } from "../Middleware/authMiddleware.js";

const authRoute = express.Router();

authRoute.post("/register", registerUser);
authRoute.post("/login", login);
authRoute.post("/admin/login", adminLogin);
authRoute.post("/logout", logout);
authRoute.get("/profile", protect, getProfile);
authRoute.get("/is-auth", protect, isAuth);
export default authRoute;
