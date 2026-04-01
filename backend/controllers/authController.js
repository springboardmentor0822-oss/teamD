// backend/controllers/authController.js
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

// ===== REGISTER =====
exports.register = async (req, res) => {
  try {
    const {
      fullName,
      name,
      email,
      password,
      phone,
      phoneNumber,
      role,
      location,
      department,
      employeeId,
      designation,
      officeLocation
    } = req.body;

    const finalName = fullName || name;
    const finalPhone = phone || phoneNumber;

    if (!finalPhone) {
      return res.status(400).json({ message: "Phone number is required" });
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { phone: finalPhone }]
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name: finalName,
      email,
      password: hashedPassword,
      phone: finalPhone,
      role,
      location,
      department,
      employeeId,
      designation,
      officeLocation
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== LOGIN =====
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // ⭐ ADD ROLE CHECK HERE
    if (user.role !== role) {
      return res.status(400).json({
        message: `You are registered as ${user.role}. Please login as ${user.role}`
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      "secretkey",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      role: user.role,
      user
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== FORGOT PASSWORD =====
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const resetToken = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetToken = resetToken;
    user.resetTokenExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes

    await user.save({ validateBeforeSave: false });

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: "shivanibande10@gmail.com", // Replace with your Gmail
        pass: "jcvc jsom qbiy cume"     // Replace with Gmail app password
      }
    });

    await transporter.sendMail({
      from: "shivanibande10@gmail.com",
      to: user.email,
      subject: "Password Reset Token",
      text: `Your password reset token is ${resetToken}. It expires in 10 minutes.`
    });

    res.json({ message: "Reset token sent to your email" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Send reset token failed" });
  }
};

// ===== RESET PASSWORD =====
exports.resetPassword = async (req, res) => {
  try {
    const { email, token, newPassword } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.resetToken !== token) return res.status(400).json({ message: "Invalid token" });
    if (!user.resetTokenExpiry || Date.now() > user.resetTokenExpiry) return res.status(400).json({ message: "Token expired" });

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetToken = null;
    user.resetTokenExpiry = null;

    await user.save();
    res.json({ message: "Password reset successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};