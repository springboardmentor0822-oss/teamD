const express = require("express");
const router = express.Router();
const Poll = require("../models/Poll");
const Vote = require("../models/Vote");


/* ========================= */
/* CREATE POLL */
/* ========================= */

router.post("/", async (req, res) => {

  try {

    const { question, description, options, location, closesOn, createdBy } = req.body;

    const formattedOptions = options
  .filter(opt => opt.trim() !== "")
  .map(opt => ({
    text: opt,
    votes: 0
  }));

const poll = new Poll({
  question,
  description,
  options: formattedOptions,
  location,
  closesOn: new Date(closesOn),
  createdBy: createdBy || "citizen"
});

    await poll.save();

    res.json(poll);

  } catch (error) {

    console.log(error);
    res.status(500).json({ message: "Poll creation failed" });

  }

});


/* ========================= */
/* GET ALL POLLS */
/* ========================= */

router.get("/", async (req, res) => {

  try {

    const polls = await Poll.find()
      .populate("respondedBy", "name")
      .sort({ createdAt: -1 });

    res.json(polls);

  } catch (error) {

    console.log(error);
    res.status(500).json({ message: "Error fetching polls" });

  }

});


/* ========================= */
/* ACTIVE POLLS */
/* ========================= */

router.get("/active", async (req, res) => {

  try {

    const today = new Date();

    const polls = await Poll.find({
      closesOn: { $gte: today }
    })
      .populate("respondedBy", "name")
      .sort({ createdAt: -1 });

    res.json(polls);

  } catch (error) {

    res.status(500).json({ message: "Error fetching active polls" });

  }

});


/* ========================= */
/* CLOSED POLLS */
/* ========================= */

router.get("/closed", async (req, res) => {

  try {

    const today = new Date();

    const polls = await Poll.find({
      closesOn: { $lt: today }
    })
      .populate("respondedBy", "name")
      .sort({ createdAt: -1 });

    res.json(polls);

  } catch (error) {

    res.status(500).json({ message: "Error fetching closed polls" });

  }

});


/* ========================= */
/* MY POLLS */
/* ========================= */
router.get("/my/:user", async (req, res) => {

  try {

    const user = req.params.user;

    const polls = await Poll.find({
      $or: [
        { createdBy: user },
        { createdBy: { $exists: true } }
      ]
    })
      .populate("respondedBy", "name")
      .sort({ createdAt: -1 });

    res.json(polls);

  } catch (error) {

    console.log(error);
    res.status(500).json({ message: "Error fetching user polls" });

  }

});


/* ========================= */
/* POLLS I VOTED ON */
/* ========================= */

router.get("/voted/:user", async (req, res) => {

  try {

    const votes = await Vote.find({ user_id: req.params.user });

    if (!votes.length) {
      return res.json([]);
    }

    const pollIds = votes.map(v => v.poll_id);

    const polls = await Poll.find({
      _id: { $in: pollIds }
    }).populate("respondedBy", "name");

    res.json(polls);

  } catch (error) {

    console.log(error);
    res.status(500).json({ message: "Error fetching voted polls" });

  }

});
// ✅ UPDATE POLL STATUS + RESPONSE
router.put("/update-status/:id", async (req, res) => {
  try {
    const { status, responseText, officialId } = req.body;

    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }

    poll.status = status; // active / closed
    poll.response = responseText || "";
    poll.respondedBy = officialId;
    poll.respondedAt = new Date();

    await poll.save();

    res.json({ message: "Poll updated successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});



/* ========================= */
/* GET SINGLE POLL */
/* ========================= */

router.get("/:id", async (req, res) => {

  try {

    const poll = await Poll.findById(req.params.id)
      .populate("respondedBy", "name");

    res.json(poll);

  } catch (error) {

    res.status(500).json({ message: "Error fetching poll" });

  }

});


/* ========================= */
/* SUBMIT VOTE */
/* ========================= */

router.post("/:id/vote", async (req, res) => {
  try {
    const poll_id = req.params.id;
    const { user_id, optionIndex } = req.body;

    const existingVote = await Vote.findOne({ poll_id, user_id });

    if (existingVote) {
      return res.json({ message: "You already voted" });
    }

    // ✅ Save vote
    const vote = new Vote({
      poll_id,
      user_id,
      optionIndex
    });

    await vote.save();

    // ✅ UPDATE POLL OPTION VOTES (IMPORTANT)
    await Poll.findByIdAndUpdate(
      poll_id,
      {
        $inc: { [`options.${optionIndex}.votes`]: 1 }
      }
    );

    res.json({ message: "Vote submitted successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Vote failed" });
  }
});


/* ========================= */
/* POLL RESULTS */
/* ========================= */

router.get("/results/:id", async (req, res) => {

  try {

    const poll = await Poll.findById(req.params.id);

    const votes = await Vote.find({ poll_id: req.params.id });

    const counts = new Array(poll.options.length).fill(0);

    votes.forEach(v => {
      counts[v.optionIndex]++;
    });

    const results = poll.options.map((opt, index) => ({
  text: opt.text,
  votes: counts[index] || 0
}));

    res.json({
      question: poll.question,
      options: results
    });

  } catch (error) {

    res.status(500).json({ message: "Error fetching results" });

  }

});


module.exports = router;