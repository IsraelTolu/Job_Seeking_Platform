import express from "express";
import { authenticateToken } from "../middleware/auth.js";
const router = express.Router();
 

//route  for recruiter
router.get("/", authenticateToken, (req, res) => {
    res.json({ message: "List of jobs" });
});

export default router;
