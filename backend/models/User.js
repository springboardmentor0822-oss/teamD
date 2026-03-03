const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    // Basic User Info
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['citizen', 'public_official'],
      required: true,
    },
    location: {
      type: String,
      required: true,
    },

    // ================= FORGOT PASSWORD =================
    resetToken: { type: String },
    resetTokenExpiry: { type: Date },

    // ================= OTP LOGIN =================
    otp: { type: String },
    otpExpiry: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);