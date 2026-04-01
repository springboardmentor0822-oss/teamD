const User = require("../models/User");

// Get pending officials
exports.getPendingOfficials = async (req, res) => {
  try {
    const officials = await User.find({
      role: "official",
      status: "pending"
    });

    res.json(officials);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Approve official
exports.approveOfficial = async (req, res) => {
  try {
    const official = await User.findById(req.params.id);

    if (!official) {
      return res.status(404).json({ message: "User not found" });
    }

    official.status = "approved";
    await official.save();

    res.json({ message: "Official approved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Reject official
exports.rejectOfficial = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.json({ message: "Official rejected and removed" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};