// backend/models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["citizen", "official"], required: true },
  location: { type: String, required: true },

  // Optional fields for officials
  department: String,
  employeeId: String,
  designation: String,
  officeLocation: String,

  // Account verification
  isVerified: { type: Boolean, default: true },

  // Forgot password
  resetToken: String,
  resetTokenExpiry: Date,
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);