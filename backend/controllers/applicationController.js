const Application = require("../models/Application");
const Job = require("../models/Job");

// POST /api/applications
const applyForJob = async (req, res, next) => {
  try {
    const { jobId } = req.body;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    const existingApplication = await Application.findOne({
      user: req.user._id,
      job: jobId,
    });
    if (existingApplication) {
      return res
        .status(400)
        .json({ message: "You have already applied for this job" });
    }

    const resume = req.file ? req.file.filename : null;
    if (!resume) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    const application = await Application.create({
      user: req.user._id,
      job: jobId,
      resume,
    });

    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};

// GET /api/applications/user
const getUserApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ user: req.user._id })
      .populate({
        path: "job",
        populate: { path: "postedBy", select: "name email" },
      })
      .sort("-createdAt");

    res.json(applications);
  } catch (error) {
    next(error);
  }
};

// GET /api/applications/job/:id
const getJobApplications = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (
      job.postedBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to view these applications" });
    }

    const applications = await Application.find({ job: req.params.id })
      .populate("user", "name email")
      .sort("-createdAt");

    res.json(applications);
  } catch (error) {
    next(error);
  }
};

// PUT /api/applications/:id/status
const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const application = await Application.findById(req.params.id).populate(
      "job"
    );
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (
      application.job.postedBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this application" });
    }

    application.status = status;
    await application.save();

    res.json(application);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  applyForJob,
  getUserApplications,
  getJobApplications,
  updateApplicationStatus,
};
