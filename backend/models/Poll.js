const mongoose = require("mongoose");

const optionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  votes: {
    type: Number,
    default: 0,
  },
});

const pollSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },

    description: String,

    options: [optionSchema],

    location: String,

   createdBy: {
  type: String  
},

    closesOn: Date,

    status: {
      type: String,
      enum: ["active", "under_review", "approved", "rejected", "closed"],
      default: "active",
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

module.exports = mongoose.model("Poll", pollSchema);