import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { verifyUser } from "../middleware/verifyUser.js";
import { createJobs, editJob, getAllJobsRecruiter } from "../controllers/JobController.js";

const router = express.Router();

//GET methods for recruiter
router.get(
	"/recruiter/my",
	authenticateToken,
	getAllJobsRecruiter
);

//POST methods for recruiter
router.post("/recruiter/createjobs", authenticateToken, createJobs)

//PUT method for recruiter
router.put("/recruiter/:id",authenticateToken, editJob)

export default router;
