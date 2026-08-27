import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { verifyUser } from "../middleware/verifyUser.js";
import { listUsers, listJobs, removeUser, removeJob, stats } from "../controllers/adminController.js";

const router = express.Router();

router.get("/stats", authenticateToken, verifyUser(["admin"]), stats);
router.get("/users", authenticateToken, verifyUser(["admin"]), listUsers);
router.delete("/users/:id", authenticateToken, verifyUser(["admin"]), removeUser);
router.get("/jobs", authenticateToken, verifyUser(["admin"]), listJobs);
router.delete("/jobs/:id", authenticateToken, verifyUser(["admin"]), removeJob);

export default router;