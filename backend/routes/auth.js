// backend/routes/auth.js

const express = require("express");
const router = express.Router();

// Import controller safely
const authController = require("../controllers/authController");

/* ========================= */
/* AUTH ROUTES */
/* ========================= */

// Register user
router.post("/register", async (req, res) => {
  try {
    await authController.register(req, res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Register route error" });
  }
});

// Login user
router.post("/login", async (req, res) => {
  try {
    await authController.login(req, res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login route error" });
  }
});

// Forgot password
router.post("/forgot-password", async (req, res) => {
  try {
    await authController.forgotPassword(req, res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Forgot password route error" });
  }
});

// Reset password
router.post("/reset-password", async (req, res) => {
  try {
    await authController.resetPassword(req, res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Reset password route error" });
  }
});

module.exports = router;