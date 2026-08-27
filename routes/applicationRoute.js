import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { verifyUser } from "../middleware/verifyUser.js";
import { uploadResume } from "../config/upload.js";
import { applyToJob, getMyApplications, getJobApplicants, updateStatus } from "../controllers/applicationController.js";

const router = express.Router();

// Seeker: apply to a job (with resume upload)
router.post(
    "/:jobId/apply",
    authenticateToken,
    verifyUser(["seeker"]),
    uploadResume.single("resume"),
    applyToJob
);

// Seeker: view my applications
router.get(
    "/mine",
    authenticateToken,
    verifyUser(["seeker"]),
    getMyApplications
);

// Recruiter: view applicants for a specific job
router.get(
    "/job/:jobId",
    authenticateToken,
    verifyUser(["recruiter"]),
    getJobApplicants
);
// Recruiter: update an applicant's status
router.patch(
    "/:id/status",
    authenticateToken,
    verifyUser(["recruiter"]),
    updateStatus
);
export default router;