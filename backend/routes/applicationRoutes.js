const express = require("express");
const {
  applyForJob,
  getUserApplications,
  getJobApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");
const { protect, authorize } = require("../middlewares/auth");
const upload = require("../middlewares/upload");

const router = express.Router();

router.post("/", protect, authorize("jobseeker"), upload.single("resume"), applyForJob);
router.get("/user", protect, getUserApplications);
router.get("/job/:id", protect, authorize("recruiter", "admin"), getJobApplications);
router.put("/:id/status", protect, authorize("recruiter", "admin"), updateApplicationStatus);

module.exports = router;
