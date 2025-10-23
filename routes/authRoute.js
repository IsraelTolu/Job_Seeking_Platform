import express from "express";
import { SignUpValidator,LoginValidator } from "../utils/errorHandler.js";
import { SignUp,Login } from "../controllers/authController.js";
const router = express.Router();

//Define the signup route using POST method
router.post("/signup", SignUpValidator, SignUp);

//Define the Login route using POST method.
router.post("/login", LoginValidator, Login);

export default router;
