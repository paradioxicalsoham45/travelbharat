const router = require("express").Router();
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const Admin = require("../models/Admin");
const protect = require("../middleware/auth");

// Slows down password guessing: 10 attempts per 15 minutes per IP
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: "Too many login attempts. Try again later." },
});

// POST /api/auth/login
router.post("/login", loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const admin = await Admin.findOne({
      email: String(email).toLowerCase(),
    }).select("+password");
    const valid = admin && (await admin.comparePassword(String(password)));

    // Same message for wrong email or wrong password
    if (!valid)
      return res.status(401).json({ message: "Invalid email or password" });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    });

    res.json({
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
});

// GET /api/auth/me  (protected: lets the frontend check a saved token)
router.get("/me", protect, (req, res) => {
  const { _id, name, email, role } = req.admin;
  res.json({ id: _id, name, email, role });
});

module.exports = router;
