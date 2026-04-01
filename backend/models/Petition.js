const mongoose = require("mongoose");

const petitionSchema = new mongoose.Schema(
  {
    creator_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    goal: {
      type: Number,
      default: 100,
    },

    status: {
      type: String,
      enum: ["under_review", "approved", "rejected", "active", "closed"],
      default: "under_review",
    },

    response: {
      type: String,
      default: "",
    },

    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    respondedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Petition", petitionSchema);