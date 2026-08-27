import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { verifyUser } from "../middleware/verifyUser.js";
import { addSavedJob, removeSavedJob, getMySavedJobs } from "../controllers/savedJobController.js";

const router = express.Router();

router.post("/:jobId", authenticateToken, verifyUser(["seeker"]), addSavedJob);
router.delete("/:jobId", authenticateToken, verifyUser(["seeker"]), removeSavedJob);
router.get("/", authenticateToken, verifyUser(["seeker"]), getMySavedJobs);

export default router;