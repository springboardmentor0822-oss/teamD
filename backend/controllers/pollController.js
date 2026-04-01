const Poll = require("../models/Poll");

/* ================================
   CREATE NEW POLL
================================ */
exports.createPoll = async (req, res) => {
  try {
    const { question, options } = req.body;

    const poll = new Poll({
      question,
      options: options.map(option => ({
        text: option,
        votes: 0
      }))
    });

    await poll.save();

    res.status(201).json({
      message: "Poll created successfully",
      poll
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================================
   GET ALL POLLS
================================ */
exports.getPolls = async (req, res) => {
  try {
    const polls = await Poll.find().sort({ createdAt: -1 });

    res.json(polls);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================================
   GET SINGLE POLL
================================ */
exports.getPollById = async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }

    res.json(poll);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================================
   VOTE IN POLL
================================ */
exports.votePoll = async (req, res) => {
  try {
    const { optionIndex } = req.body;

    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }

    poll.options[optionIndex].votes += 1;

    await poll.save();

    res.json({
      message: "Vote submitted successfully",
      poll
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================================
   DELETE POLL
================================ */
exports.deletePoll = async (req, res) => {
  try {
    await Poll.findByIdAndDelete(req.params.id);

    res.json({ message: "Poll deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};