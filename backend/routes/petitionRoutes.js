const express = require("express");
const router = express.Router();
const Petition = require("../models/Petition");
const Signature = require("../models/Signature");

/* ============================
   CREATE PETITION
============================ */
router.post("/", async (req, res) => {
  try {
    const { creator_id, title, description, category, location, goal } = req.body;

    const petition = await Petition.create({
      creator_id,
      title,
      description,
      category,
      location,
      goal: goal || 100,
      status: "under_review",
      response: "" // ✅ important
    });

    res.status(201).json({
      message: "Petition created successfully",
      petition,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating petition",
      error: error.message,
    });
  }
});

/* ============================
   GET ALL PETITIONS
============================ */
router.get("/", async (req, res) => {
  try {
    const { category, location, status } = req.query;

    let filter = {};

    if (category) {
      filter.category = { $regex: category, $options: "i" };
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (status) {
      filter.status = status;
    }

    console.log("FILTER:", filter); // 🔍 debug

    const petitions = await Petition.find(filter)
      .populate("respondedBy", "name");

    const result = await Promise.all(
      petitions.map(async (p) => {
        const sigCount = await Signature.countDocuments({
          petition_id: p._id,
        });

        return {
          ...p.toObject(),
          signaturesCount: sigCount,
          goal: p.goal || 100,
          response: p.response || "",
          status: p.status,
        };
      })
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching petitions",
      error: error.message,
    });
  }
});

/* ============================
   GET SINGLE PETITION
============================ */
router.get("/:id", async (req, res) => {
  try {
    const petition = await Petition.findById(req.params.id);

    if (!petition) {
      return res.status(404).json({
        message: "Petition not found",
      });
    }

    const sigCount = await Signature.countDocuments({
      petition_id: petition._id,
    });

    res.json({
      ...petition.toObject(),
      signaturesCount: sigCount,
      goal: petition.goal || 100,
      response: petition.response || "",
      status: petition.status,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching petition",
      error: error.message,
    });
  }
});

/* ============================
   UPDATE PETITION (OFFICIAL)
============================ */
router.put("/:id", async (req, res) => {
  try {
    const { status, response, official_id } = req.body;

    const petition = await Petition.findById(req.params.id);

    if (!petition) {
      return res.status(404).json({ message: "Petition not found" });
    }

    if (status) {
      petition.status = status;
    }

    if (response !== undefined) {
      petition.response = response;
      petition.respondedBy = official_id;
      petition.respondedAt = new Date();
    }

    await petition.save();

    res.json({
      message: "Petition updated successfully",
      petition,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating petition",
      error: error.message,
    });
  }
});

/* ============================
   DELETE PETITION
============================ */
router.delete("/:id", async (req, res) => {
  try {
    const petition = await Petition.findByIdAndDelete(req.params.id);

    if (!petition) {
      return res.status(404).json({
        message: "Petition not found",
      });
    }

    await Signature.deleteMany({ petition_id: req.params.id });

    res.json({
      message: "Petition deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting petition",
      error: error.message,
    });
  }
});

/* ============================
   SIGN PETITION
============================ */
router.post("/:id/sign", async (req, res) => {
  try {
    const { user_id } = req.body;
    const petition_id = req.params.id;

    const existing = await Signature.findOne({
      petition_id,
      user_id,
    });

    if (existing) {
      return res.status(400).json({
        message: "You already signed this petition",
      });
    }

    const signature = await Signature.create({
      petition_id,
      user_id,
    });

    res.status(201).json({
      message: "Petition signed successfully",
      signature,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error signing petition",
      error: error.message,
    });
  }
});

/* ============================
   GET SIGNATURES
============================ */
router.get("/:id/signatures", async (req, res) => {
  try {
    const signatures = await Signature.find({
      petition_id: req.params.id,
    }).populate("user_id", "name email");

    res.json(signatures);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching signatures",
      error: error.message,
    });
  }
});

module.exports = router;