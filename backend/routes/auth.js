  const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


// ================= REGISTER =================
router.post('/register', async (req, res) => {
    try {
        const { fullName, phoneNumber, email, password, role, location } = req.body;

        // Check existing email
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        // Check existing phone number (recommended)
        const existingPhone = await User.findOne({ phoneNumber });
        if (existingPhone) {
            return res.status(400).json({ message: "Phone number already registered" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            fullName,
            phoneNumber,
            email,
            password: hashedPassword,
            role,
            location
        });

        await newUser.save();

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ================= EMAIL LOGIN =================
router.post('/login/email', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            "secretkey",
            { expiresIn: "1h" }
        );

        res.json({
            message: "Login successful",
            token
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ================= SEND OTP =================
router.post('/login/otp/send', async (req, res) => {
    try {
        const { phoneNumber } = req.body;

        // Check if phone exists (Only registered users)
        const user = await User.findOne({ phoneNumber });
        if (!user) {
            return res.status(400).json({ message: "Mobile number not registered" });
        }

        // Generate 6-digit OTP
        const generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

        // Save OTP and Expiry (5 minutes)
        user.otp = generatedOTP;
        user.otpExpiry = Date.now() + 5 * 60 * 1000;
        await user.save();

        res.json({
            message: "OTP sent successfully",
            otp: generatedOTP // For testing only (remove in production)
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ================= VERIFY OTP =================
router.post('/login/otp/verify', async (req, res) => {
    try {
        const { phoneNumber, otp } = req.body;

        const user = await User.findOne({ phoneNumber });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        // Check OTP match
        if (user.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        // Check expiry
        if (!user.otpExpiry || Date.now() > user.otpExpiry) {
            return res.status(400).json({ message: "OTP expired" });
        }

        // Clear OTP after successful verification
        user.otp = null;
        user.otpExpiry = null;
        await user.save();

        // Generate JWT token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            "secretkey",
            { expiresIn: "1h" }
        );

        res.json({
            message: "OTP verified successfully",
            token
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;