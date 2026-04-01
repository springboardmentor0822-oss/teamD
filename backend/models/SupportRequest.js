const mongoose = require("mongoose");

const supportSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            lowercase: true,
            trim: true,
        },

        issueType: {
            type: String,
            required: [true, "Issue type is required"],
            enum: ["Petition Issue", "Poll Issue", "Login Problem", "Other"],
        },

        message: {
            type: String,
            required: [true, "Message is required"],
            minlength: 10,
        },

        // ⭐ NEW FIELDS (VERY IMPORTANT)
        status: {
            type: String,
            enum: ["Pending", "In Progress", "Resolved"],
            default: "Pending",
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium",
        },

        assignedTo: {
            type: String, // later you can store official ID
            default: null,
        },
        responses: [
            {
                message: String,
                repliedBy: String,
                date: { type: Date, default: Date.now }
            }
        ]
    },
    {
        timestamps: true, // auto adds createdAt & updatedAt
    }
);

module.exports = mongoose.model("SupportRequest", supportSchema);