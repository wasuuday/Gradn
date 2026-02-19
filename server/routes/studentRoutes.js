const express = require("express");
const router = express.Router();

const { getProfile, applyJob } = require("../controllers/studentController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Get logged in student's profile
router.get("/profile", protect, authorize("student"), getProfile);

// Apply to job
router.post("/apply", protect, authorize("student"), applyJob);

module.exports = router;
