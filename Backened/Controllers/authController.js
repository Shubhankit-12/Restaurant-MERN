import User from "../Models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// generate jwt token

const generateToken = async (res, payload) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    maxAge: 168 * 60 * 60 * 1000,
  });
  return token;
};

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.json({
        message: "please fill all the fileds",
        success: false,
      });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ message: "User already exists", success: false });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    return res.json({ message: "User registered successfully", success: true });
  } catch (error) {
    console.log(`ERROR IS`, error.message);
    return res.json({ message: "Internal server error", success: false });
  }
};

// login User

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({
        message: "please fill all the fileds",
        success: false,
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: "user does not exist", success: false });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ message: "Invalid credentials", success: false });
    }
    generateToken(res, { id: user._id, role: user.isAdmin ? "admin" : "user" });
    res.json({
      message: "user logged in succesfully",
      success: true,
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(`ERROR IS`, error.message);
    return res.json({ message: "Internal server error", success: false });
  }
};

// admin login

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({
        message: "please fill all the fileds",
        success: false,
      });
    }
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (email != adminEmail || password != adminPassword) {
      return res.json({ message: "Invalid credentials", success: false });
    }
    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 168 * 60 * 60 * 1000,
    });
    return res.json({
      success: true,
      message: "admin logged in successfully",
      admin: adminEmail,
    });
  } catch (error) {
    console.log(`ERROR IS`, error.message);
    return res.json({ message: "Internal server error", success: false });
  }
};

// logout

export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.json({ message: "User logout successfully", success: true });
  } catch (err) {
    console.log(`ERROR IS`, err.message);
    return res.json({ message: "Internal server error", success: false });
  }
};

export const getProfile = async (req, res) => {
  try {
    const { id } = req.user;
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res
        .status(401)
        .json({ message: "User not found", success: false });
    }
    return res.json({ user });
  } catch (error) {
    return res.json({ message: "Internal server error", success: false });
  }
};

export const isAuth = async (req, res) => {
  try {
    const { id } = req.user;
    const user = await User.findById(id).select("-password");
    res.json({ success: true, user, admin: user.isAdmin }); // ✅ added admin field
  } catch (error) {
    return res.json({ message: "Internal server error", success: false });
  }
};
