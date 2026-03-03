const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ================= REGISTER =================
router.post('/register', async (req, res) => {
    try {
        // Accept both frontend field names safely
        const { fullName, name, phoneNumber, phone, email, password, role, location } = req.body;

        // Normalize values
        const finalName = fullName || name;
        const finalPhone = phoneNumber || phone;

        const existingUser = await User.findOne({ email });
        if (existingUser)
            return res.status(400).json({ message: "Email already exists" });

        const existingPhone = await User.findOne({ phone: finalPhone });
        if (existingPhone)
            return res.status(400).json({ message: "Phone number already registered" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: finalName,
            phone: finalPhone,
            email,
            password: hashedPassword,
            role,
            location
        });

        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ================= EMAIL LOGIN =================
router.post('/login/email', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(400).json({ message: "Invalid password" });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            "secretkey",
            { expiresIn: "1h" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                name: user.name,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ================= SEND OTP LOGIN =================
router.post('/login/otp/send', async (req, res) => {
    try {
        const { phone } = req.body;

        const user = await User.findOne({ phone });
        if (!user)
            return res.status(400).json({ message: "Mobile number not registered" });

        const generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

        user.otp = generatedOTP;
        user.otpExpiry = Date.now() + 5 * 60 * 1000;

        await user.save();

        res.json({
            message: "OTP sent successfully",
            otp: generatedOTP  // remove in production
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ================= VERIFY OTP LOGIN =================
router.post('/login/otp/verify', async (req, res) => {
    try {
        const { phone, otp } = req.body;

        const user = await User.findOne({ phone });
        if (!user)
            return res.status(400).json({ message: "User not found" });

        if (user.otp !== otp)
            return res.status(400).json({ message: "Invalid OTP" });

        if (!user.otpExpiry || Date.now() > user.otpExpiry)
            return res.status(400).json({ message: "OTP expired" });

        user.otp = null;
        user.otpExpiry = null;
        await user.save();

        const token = jwt.sign(
            { id: user._id, role: user.role },
            "secretkey",
            { expiresIn: "1h" }
        );

        res.json({
            message: "OTP verified successfully",
            token,
            user: {
                name: user.name,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ================= FORGOT PASSWORD (Generate Token) =================
router.post('/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "User not found" });

        // Generate 6-digit reset token
        const resetToken = Math.floor(100000 + Math.random() * 900000).toString();
        user.resetToken = resetToken;
        user.resetTokenExpiry = Date.now() + 10 * 60 * 1000; // 10 mins validity

        await user.save();

        res.json({
            message: "Reset token generated. Use this token to reset password",
            resetToken  // remove in production
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ================= RESET PASSWORD =================
router.post('/reset-password', async (req, res) => {
    try {
        const { email, token, newPassword } = req.body;

        const user = await User.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "User not found" });

        if (user.resetToken !== token)
            return res.status(400).json({ message: "Invalid token" });

        if (!user.resetTokenExpiry || Date.now() > user.resetTokenExpiry)
            return res.status(400).json({ message: "Token expired" });

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetToken = null;
        user.resetTokenExpiry = null;

        await user.save();

        res.json({ message: "Password reset successful" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
