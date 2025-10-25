import express from "express";
import authRoute from "./routes/authRoute.js";
import jobRoute from "./routes/JobRoute.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();


//middleware to parse json data
app.use(express.json());
//define routes
app.use("/api/auth", authRoute);
app.use("/api/jobs", jobRoute);


export default app;
