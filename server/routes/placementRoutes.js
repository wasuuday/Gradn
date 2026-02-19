const express = require("express");
const router = express.Router();

const { getCollegeStudents } = require("../controllers/placementController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Get all students from same college
router.get("/students", protect, authorize("placement"), getCollegeStudents);

module.exports = router;
