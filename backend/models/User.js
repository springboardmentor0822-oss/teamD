const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true,
        unique: true   // Prevent duplicate phone numbers
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['citizen', 'public_official'],
        required: true
    },
    location: {                 
        type: String,
        required: true
    },

    // 🔹 OTP Fields
    otp: {
        type: String
    },
    otpExpiry: {
        type: Date
    },
    otpVerified: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);