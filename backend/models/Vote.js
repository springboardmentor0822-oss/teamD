const mongoose = require("mongoose");

const VoteSchema = new mongoose.Schema({

  poll_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Poll",
    required: true
  },

  user_id: {
    type: String,   // changed from ObjectId to String
    required: true
  },

  optionIndex: {
    type: Number,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Vote", VoteSchema);