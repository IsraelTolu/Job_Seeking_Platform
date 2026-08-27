import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { verifyUser } from "../middleware/verifyUser.js";
import {
    createJobs,
    editJob,
    getAllJobsRecruiter,
    getAvailableJobs,
    removeJob,
    getSingleJob,
} from "../controllers/JobController.js";

const router = express.Router();

//GET methods for recruiter
router.get(
	"/recruiter/my",
	authenticateToken,
	verifyUser(["recruiter"]),
	getAllJobsRecruiter
);

//POST methods for recruiter
router.post(
	"/recruiter/createjobs",
	authenticateToken,
	verifyUser(["recruiter"]),
	createJobs
);

//PUT method for recruiter
router.put(
	"/recruiter/:id/updatejob",
	authenticateToken,
	verifyUser(["recruiter"]),
	editJob
);

//DELETE method for recruiter
router.delete(
	"/recruiter/:id/deletejob",
	authenticateToken,
	verifyUser(["recruiter"]),
	removeJob
);

//routes for seeker
//get all available recruiting job
 
router.get("/", authenticateToken, verifyUser(["seeker", "recruiter"]), getAvailableJobs)
router.get("/:id", authenticateToken, verifyUser(["seeker", "recruiter"]), getSingleJob)
export default router;
