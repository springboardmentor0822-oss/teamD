const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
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
    location: {                 // ✅ NEW FIELD ADDED
        type: String,
        required: true
    },
    otp: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

