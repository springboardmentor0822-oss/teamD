// backend/server.js

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// =====================
// ✅ MIDDLEWARES
// =====================
app.use(cors());
app.use(express.json());

// =====================
// ✅ ROUTES IMPORT
// =====================
const authRoutes = require("./routes/auth");
const petitionRoutes = require("./routes/petitionRoutes");
const dashboardRoutes = require("./routes/dashboard");
const pollRoutes = require("./routes/pollRoutes");
const adminRoutes = require("./routes/adminRoutes");
const supportRoutes = require("./routes/support"); // ⭐ NEW

// =====================
// ✅ TEST ROUTE
// =====================
app.get("/", (req, res) => {
  res.send("🚀 Civix Server is running...");
});

// =====================
// ✅ API ROUTES
// =====================
app.use("/api/auth", authRoutes);
app.use("/api/petitions", petitionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/polls", pollRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/support", supportRoutes); // ⭐ NEW

// =====================
// ❌ 404 HANDLER
// =====================
app.use((req, res) => {
  res.status(404).json({ message: "❌ Route not found" });
});

// =====================
// ✅ MONGODB CONNECTION
// =====================
const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
  console.error("❌ MONGO_URI not found in .env file");
  process.exit(1);
}

mongoose.connect(mongoUri)
  .then(() => {
    console.log("✅ MongoDB connected successfully");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:");
    console.error(err);
    process.exit(1);
  });