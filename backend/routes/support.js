const express = require("express");
const router = express.Router();
const SupportRequest = require("../models/SupportRequest");

// CREATE SUPPORT REQUEST
router.post("/", async (req, res) => {
    try {
        const { name, email, issueType, message } = req.body;

        if (!name || !email || !issueType || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const newRequest = new SupportRequest({
            name,
            email,
            issueType,
            message,
        });

        await newRequest.save();

        res.status(201).json({
            success: true,
            message: "✅ Support request submitted successfully",
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "❌ Server error",
        });
    }
});

module.exports = router;