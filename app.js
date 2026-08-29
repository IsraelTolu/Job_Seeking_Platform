import express from "express";
import cors from "cors";
import authRoute from "./routes/authRoute.js";
import jobRoute from "./routes/JobRoute.js";
import applicationRoute from "./routes/applicationRoute.js";
import savedJobRoute from "./routes/savedJobRoute.js";
import adminRoute from "./routes/adminRoute.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();

//middleware to allow requests from the frontend
app.use(cors({
  origin: ["http://localhost:5173", "https://joblink-frontend-lac.vercel.app"],
  credentials: true,
}));

//middleware to parse json data
app.use(express.json());
app.use("/storage/uploads", express.static("storage/uploads"));
//define routes
app.use("/api/auth", authRoute);
app.use("/api/jobs", jobRoute);
app.use("/api/applications", applicationRoute);
app.use("/api/saved-jobs", savedJobRoute);
app.use("/api/admin", adminRoute);

export default app;