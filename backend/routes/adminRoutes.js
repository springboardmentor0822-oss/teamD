// backend/routes/adminRoutes.js

const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const {
  getPendingOfficials,
  approveOfficial,
  rejectOfficial,
  getAllUsers,
  deleteUser
} = require("../controllers/adminController");

// =======================
// Middleware for authentication
// =======================
function authMiddleware(req, res, next) {
  const token = req.header("Authorization");
  if (!token) {
    return res.status(401).json({ message: "Access denied: no token provided" });
  }

  try {
    const verified = jwt.verify(token, "secretkey"); // Use your JWT secret
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ message: "Invalid token" });
  }
}

// =======================
// Middleware for role checking
// =======================
function roleMiddleware(requiredRole) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "User not logged in" });
    }

    if (req.user.role !== requiredRole) {
      return res.status(403).json({ message: "Access denied: insufficient permissions" });
    }

    next();
  };
}

// =======================
// Admin routes
// =======================

// Get all pending officials
router.get("/officials/pending", authMiddleware, roleMiddleware("admin"), getPendingOfficials);

// Approve official
router.put("/officials/approve/:id", authMiddleware, roleMiddleware("admin"), approveOfficial);

// Reject official
router.delete("/officials/reject/:id", authMiddleware, roleMiddleware("admin"), rejectOfficial);

// Get all users
router.get("/users", authMiddleware, roleMiddleware("admin"), getAllUsers);

// Delete user
router.delete("/users/:id", authMiddleware, roleMiddleware("admin"), deleteUser);

module.exports = router;