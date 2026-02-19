const express = require("express");
const router = express.Router();

const { getMyJobs, getApplicants } = require("../controllers/recruiterController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Get recruiter’s own jobs
router.get("/my-jobs", protect, authorize("recruiter"), getMyJobs);

// Get applicants for a specific job
router.get("/applicants/:job_id", protect, authorize("recruiter"), getApplicants);

module.exports = router;
